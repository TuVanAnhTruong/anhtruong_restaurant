<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderItemController extends Controller
{
    // 1. Lấy danh sách món trong order
    public function index(Order $order)
    {
        $items = $order->items()->with('product')->get();
        return response()->json($items);
    }

    // 2. Thêm món vào order
    public function store(Request $request, Order $order)
    {
        $data = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity'   => 'required|integer|min:1',
            'price'      => 'required|numeric|min:0',
        ]);

        $data['order_id'] = $order->id;
        $data['subtotal'] = $data['quantity'] * $data['price'];

        $item = null; // FIX lỗi Undefined variable $item

        DB::transaction(function () use ($data, $order, &$item) {
            $item = OrderItem::create($data);

            $order->total_amount += $item->subtotal;
            $order->save();
        });

        return response()->json([
            'message' => 'Item added successfully',
            'item' => $item,
            'order_total' => $order->total_amount
        ]);
    }


    // 3. Cập nhật món trong order
    public function update(Request $request, Order $order, OrderItem $item)
    {
        $request->validate([
            'quantity' => 'nullable|integer|min:1',
            'price' => 'nullable|numeric|min:0',
        ]);

        // Trừ subtotal cũ ra tổng tiền
        $order->total_amount -= $item->subtotal;

        // Cập nhật thông tin mới
        if ($request->has('quantity')) $item->quantity = $request->quantity;
        if ($request->has('price')) $item->price = $request->price;
        $item->subtotal = $item->quantity * $item->price;
        $item->save();

        // Cộng subtotal mới vào tổng tiền
        $order->total_amount += $item->subtotal;
        $order->save();

        return response()->json([
            'message' => 'Item updated successfully',
            'item' => $item,
            'order_total' => $order->total_amount
        ]);
    }

    // 4. Xóa món khỏi order
    public function destroy(Order $order, OrderItem $item)
    {
        // Trừ subtotal khỏi tổng tiền
        $order->total_amount -= $item->subtotal;
        $order->save();

        $item->delete();

        return response()->json([
            'message' => 'Item deleted successfully',
            'order_total' => $order->total_amount
        ]);
    }

    // 5. Cập nhật trạng thái món (đang nấu / hoàn thành / hủy)
    // public function updateStatus(Request $request, $id)
    // {
    //     $request->validate([
    //         'status' => 'required|in:pending,cooking,done,canceled'
    //     ]);

    //     $item = OrderItem::with('order')->findOrFail($id);

    //     if ($item->order->status === 'paid') {
    //         return response()->json([
    //             'message' => 'Order đã thanh toán, không thể cập nhật món'
    //         ], 400);
    //     }

    //     $item->status = $request->status;
    //     $item->save();

    //     return response()->json([
    //         'message' => 'Cập nhật trạng thái thành công',
    //         'item' => $item
    //     ]);
    // }
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,cooking,done,canceled'
        ]);

        $item = OrderItem::with('order')->find($id);

        if (!$item) {
            // ✅ item đã bị xóa → bỏ qua, KHÔNG báo lỗi
            return response()->json([
                'message' => 'Item không tồn tại (đã bị xóa)'
            ], 200);
        }

        if ($item->order->status === 'paid') {
            return response()->json([
                'message' => 'Order đã thanh toán, không thể cập nhật món'
            ], 400);
        }

        $item->status = $request->status;
        $item->save();

        return response()->json([
            'message' => 'Cập nhật trạng thái thành công',
            'item' => $item
        ]);
    }

    public function updateQuantity(Request $request, $id)
    {
        $data = $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $item = OrderItem::with('order')->findOrFail($id);

        // ❌ Không cho sửa món đã hoàn thành
        if ($item->status === 'done') {
            return response()->json([
                'message' => 'Không thể thay đổi món đã hoàn thành'
            ], 400);
        }

        DB::transaction(function () use ($item, $data) {
            $order = $item->order;

            // Trừ subtotal cũ
            $order->total_amount -= $item->subtotal;

            // Update
            $item->quantity = $data['quantity'];
            $item->subtotal = $item->quantity * $item->price;
            $item->save();

            // Cộng subtotal mới
            $order->total_amount += $item->subtotal;
            $order->save();
        });

        return response()->json([
            'item' => $item,
            'order_total' => $item->order->total_amount
        ]);
    }
}
