<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\OrderItem;

class KitchenController extends Controller
{
    // Bếp xem món
    public function index()
    {
        return OrderItem::with(['order.table', 'product'])
            ->whereIn('status', ['sent', 'cooking'])
            ->orderBy('created_at')
            ->get();
    }

    // Bếp bắt đầu nấu
    public function cooking($id)
    {
        OrderItem::where('id', $id)
            ->where('status', 'sent')
            ->update(['status' => 'cooking']);
    }

    // Bếp nấu xong
    public function done($id)
    {
        OrderItem::where('id', $id)
            ->where('status', 'cooking')
            ->update(['status' => 'done']);
    }

    public function history()
    {
        $items = OrderItem::with([
            'product',
            'order.table'
        ])
            ->whereIn('status', ['done', 'served'])
            ->orderBy('updated_at', 'desc')
            ->get();

        return response()->json($items);
    }
}
