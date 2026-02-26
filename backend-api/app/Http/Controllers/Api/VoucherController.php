<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Voucher;
use App\Models\Bill;


class VoucherController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'code' => 'required|unique:vouchers,code',
            'type' => 'required|in:percent,fixed',
            'value' => 'required|numeric|min:1',
            'min_order_value' => 'nullable|numeric|min:0',
            'usage_limit' => 'nullable|integer|min:1',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',
        ]);

        $voucher = Voucher::create([
            'code' => strtoupper($request->code),
            'type' => $request->type,
            'value' => $request->value,
            'min_order_value' => $request->min_order_value ?? 0,
            'usage_limit' => $request->usage_limit,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'is_active' => true,
        ]);

        return response()->json([
            'message' => 'Tạo voucher thành công',
            'data' => $voucher
        ]);
    }

    public function apply(Request $request)
    {
        $request->validate([
            'code' => 'required',
            'order_total' => 'required|numeric|min:0',
        ]);

        $voucher = Voucher::where('code', $request->code)
            ->where('is_active', true)
            ->first();

        if (!$voucher) {
            return response()->json([
                'message' => 'Voucher không hợp lệ'
            ], 400);
        }

        if (now()->lt($voucher->start_date) || now()->gt($voucher->end_date)) {
            return response()->json([
                'message' => 'Voucher đã hết hạn'
            ], 400);
        }

        if (
            $voucher->usage_limit &&
            $voucher->used_count >= $voucher->usage_limit
        ) {
            return response()->json([
                'message' => 'Voucher đã hết lượt sử dụng'
            ], 400);
        }

        if ($request->order_total < $voucher->min_order_value) {
            return response()->json([
                'message' => 'Chưa đủ điều kiện áp dụng voucher'
            ], 400);
        }

        $discount = $voucher->type === 'percent'
            ? min($request->order_total * $voucher->value / 100, $request->order_total)
            : min($voucher->value, $request->order_total);

        return response()->json([
            'voucher' => $voucher,
            'discount' => $discount,
            'final_total' => $request->order_total - $discount
        ]);
    }
}
