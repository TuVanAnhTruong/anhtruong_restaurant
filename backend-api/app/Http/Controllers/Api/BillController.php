<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Bill;
use App\Models\BillItem;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class BillController extends Controller
{
    // GET /api/bills
    public function index()
    {
        return Bill::with('table')
            ->orderByDesc('created_at')
            ->get();
    }

    // POST /api/bills
    public function store(Request $request)
    {
        $request->validate([
            'table_id' => 'required|exists:tables,id',
            'payment_method' => 'required|string',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price' => 'required|numeric|min:0',
        ]);

        return DB::transaction(function () use ($request) {

            $total = collect($request->items)
                ->sum(fn($i) => $i['price'] * $i['quantity']);

            $bill = Bill::create([
                'table_id' => $request->table_id,
                'staff_id' => $request->staff_id,
                'total_amount' => $total,
                'payment_method' => $request->payment_method,
                'payment_status' => 'paid',
            ]);
            foreach ($request->items as $item) {
                BillItem::create([
                    'bill_id' => $bill->id,
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                ]);
            }
            // load lại quan hệ
            $bill->load(['table', 'items.product', 'staff.user']);

            return response()->json($bill, 201);
        });
    }

    // GET /api/bills/{id}
    public function show($id)
    {
        return Bill::with([
            'table',
            'items.product',
            'voucher',
            'staff.user'
        ])->findOrFail($id);
    }


    // PUT /api/bills/{id}
    public function update(Request $request, $id)
    {
        $bill = Bill::findOrFail($id);

        $bill->update($request->only([
            'payment_method',
            'payment_status'
        ]));

        return response()->json($bill);
    }

    // DELETE /api/bills/{id}
    public function destroy($id)
    {
        Bill::findOrFail($id)->delete();
        return response()->json([
            'message' => 'Xóa bill thành công'
        ]);
    }
    public function revenueByStaff(Request $request)
    {
        $date = $request->query('date', now()->toDateString());

        $data = Bill::select(
            'staff_id',
            DB::raw('COUNT(id) as total_bill'),
            DB::raw('SUM(total_amount - IFNULL(discount_amount, 0)) as total_revenue')
        )
            ->whereDate('created_at', $date)
            ->where('payment_status', 'paid')
            ->whereNotNull('staff_id')
            ->groupBy('staff_id')
            ->with('staff.user')
            ->orderByDesc('total_revenue')
            ->get();


        return response()->json($data);
    }

    public function revenueByStaffDailyRange(Request $request)
    {
        $request->validate([
            'from' => 'required|date',
            'to'   => 'required|date|after_or_equal:from'
        ]);

        $from = Carbon::parse($request->from)->startOfDay();
        $to   = Carbon::parse($request->to)->endOfDay();

        $rows = Bill::select(
            DB::raw('DATE(created_at) as date'),
            'staff_id',
            DB::raw('COUNT(id) as total_bill'),
            DB::raw('SUM(total_amount - IFNULL(discount_amount,0)) as total_revenue')
        )
            ->where('payment_status', 'paid')
            ->whereNotNull('staff_id')
            ->whereBetween('created_at', [$from, $to])
            ->groupBy('date', 'staff_id')
            ->orderBy('date')
            ->get();

        $rows->load('staff.user');

        return response()->json(
            $rows->groupBy('date')
        );
    }
}
