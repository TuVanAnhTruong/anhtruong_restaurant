<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Models\Product;
use App\Http\Controllers\Controller;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    // ✅ Lấy tất cả sản phẩm
    // public function list(Request $request)
    // {
    //     $limit = $request->limit ?? 25;
    //     $products = Product::orderBy('created_at', 'desc')
    //         ->limit($limit)
    //         ->get();
    //     return response()->json($products);
    // }

    public function list(Request $request)
    {
        $limit = $request->limit ?? 40;
        $categorySlug = $request->category ?? 'all';

        $query = Product::query()
            ->where('status', 'Còn')   // 🔥 CHỈ LẤY SẢN PHẨM CÒN HÀNG
            ->with('category')
            ->orderBy('created_at', 'desc');

        if ($categorySlug !== 'all') {
            $query->where('category_id', $categorySlug);
        }

        $products = $query->limit($limit)
            ->get()
            ->map(function ($p) {
                if ($p->image) {
                    $p->image_url = asset('storage/' . $p->image);
                }
                return $p;
            });

        return response()->json($products);
    }



    // ✅ Lấy chi tiết sản phẩm + tăng view
    // public function row($id)
    // {
    //     $product = Product::find($id);
    //     if (!$product) {
    //         return response()->json(['message' => 'Không tìm thấy sản phẩm'], 404);
    //     }

    //     // Tăng lượt xem
    //     $product->increment('view', 1);
    //     $product->refresh();

    //     return response()->json($product);
    // }


    public function show($id)
    {
        $product = Product::with('category')->find($id);

        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        return response()->json($product);
    }


    // ✅ Tạo sản phẩm mới
    public function store(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:category,id',
            'name' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'price' => 'required|numeric',
            'status' => 'required|in:Còn,Hết',
        ]);

        $imagePath = null;

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('products', 'public');
        }

        $product = Product::create([
            'category_id' => $request->category_id,
            'name' => $request->name,
            'image' => $imagePath,
            'price' => $request->price,
            'status' => $request->status,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Tạo sản phẩm thành công',
            'data' => $product
        ]);
    }


    public function update(Request $request, $id)
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy sản phẩm'
            ], 404);
        }

        $request->validate([
            'category_id' => 'sometimes|exists:category,id',
            'name'        => 'sometimes|string|max:255',
            'price'       => 'sometimes|numeric',
            'status'      => 'sometimes|in:Còn,Hết',
            'image'       => 'sometimes|file|image|mimes:jpg,jpeg,png,webp|max:2048'
        ]);

        if ($request->has('category_id')) $product->category_id = $request->category_id;
        if ($request->has('name'))        $product->name = $request->name;
        if ($request->has('price'))       $product->price = $request->price;
        if ($request->has('status'))      $product->status = $request->status;

        // Upload ảnh giống y hệt code 1
        if ($request->hasFile('image')) {

            // Xóa ảnh cũ
            if ($product->image && Storage::disk('public')->exists($product->image)) {
                Storage::disk('public')->delete($product->image);
            }

            $file = $request->file('image');

            $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();

            // LƯU VÀO: storage/app/public/images/products
            $path = $file->storeAs('images/products', $filename, 'public');

            // Lưu vào DB (ví dụ: images/products/abc.webp)
            $product->image = $path;
        }


        $product->save();
        $product->refresh(); // quan trọng!

        return response()->json([
            'status' => true,
            'message' => 'Cập nhật sản phẩm thành công',
            'data' => $product
        ]);
    }


    // ✅ Xóa sản phẩm
    public function destroy($id)
    {
        $product = Product::find($id);
        if (!$product) {
            return response()->json(['status' => false, 'message' => 'Không tìm thấy sản phẩm'], 404);
        }

        $product->delete();

        return response()->json([
            'status' => true,
            'message' => 'Xóa sản phẩm thành công'
        ]);
    }
}
