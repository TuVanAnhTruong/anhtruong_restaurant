<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;


class CategoryApiController extends Controller
{
    //Lấy danh sách
    public function list(Request $request)
    {
        $limit = ($request->limit) ?? 10;
        $categorys = Category::query()
            ->orderBy('created_at', 'desc')
            ->limit($limit)
            ->get();
        return response()->json($categorys);
    }

    // Lấy chi tiết category
    public function show($id)
    {
        $category = Category::find($id);

        if (!$category) {
            return response()->json(['message' => 'Category not found'], 404);
        }

        return response()->json($category);
    }

    // Tạo category mới
    public function store(Request $request)
    {
        // Validate dữ liệu
        $request->validate([
            'name' => 'required|string|max:255',
        ]);

        // Tạo category
        $category = Category::create([
            'name' => $request->name,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Category created successfully',
            'data' => $category
        ], 201);
    }
    //Cạp nhập
    public function update(Request $request, $id)
    {
        $category = Category::find($id);

        if (!$category) {
            return response()->json([
                'status' => false,
                'message' => 'Category not found'
            ], 404);
        }

        // Validate
        $request->validate([
            'name' => 'sometimes|string|max:255',
        ]);

        if ($request->has('name')) {
            $category->name = $request->name;
        }

        $category->save();

        return response()->json([
            'status' => true,
            'message' => 'Updated successfully',
            'data' => $category
        ]);
    }

    // Xóa category
    public function destroy($id)
    {
        $category = Category::find($id);

        if (!$category) {
            return response()->json([
                'status' => false,
                'message' => 'Category not found'
            ], 404);
        }

        $category->delete();

        return response()->json([
            'status' => true,
            'message' => 'Category deleted successfully'
        ]);
    }
}
