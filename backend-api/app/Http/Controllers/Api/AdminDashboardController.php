<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use App\Models\Bill;

class AdminDashboardController extends Controller
{
    // public function stats()
    // {
    //     return response()->json([
    //         'users' => User::count(),
    //         'orders' => Order::count(),
    //         'earnings' => Order::where('status', 'paid')
    //             ->whereDate('created_at', today())
    //             ->sum('total_amount'),
    //         'balance' => Order::where('status', 'paid')->sum('total_amount'),
    //     ]);
    // }
    public function stats()
    {
        return response()->json([
            'users'  => User::count(),

            // Tổng số order (vẫn có thể giữ để thống kê hoạt động)
            'orders' => Order::count(),

            // 💰 Doanh thu hôm nay (bill đã thanh toán)
            'earnings' => Bill::where('payment_status', 'paid')
                ->whereDate('created_at', Carbon::today())
                ->select(DB::raw('SUM(total_amount - IFNULL(discount_amount, 0)) as revenue'))
                ->value('revenue') ?? 0,

            // 💰 Tổng doanh thu toàn hệ thống
            'balance' => Bill::where('payment_status', 'paid')
                ->select(DB::raw('SUM(total_amount - IFNULL(discount_amount, 0)) as revenue'))
                ->value('revenue') ?? 0,
        ]);
    }

    public function revenueByMonth()
    {
        $year = Carbon::now()->year; // 🔥 QUAN TRỌNG

        $data = [];

        for ($m = 1; $m <= 12; $m++) {
            $data[] = [
                'month' => 'T' . $m,
                'revenue' => Order::where('status', 'paid')
                    ->whereYear('created_at', $year)   //FIX
                    ->whereMonth('created_at', $m)
                    ->sum('total_amount')
            ];
        }

        return response()->json($data);
    }
    public function todayRevenue()
    {
        $revenue = Bill::where('payment_status', 'paid')
            ->whereDate('created_at', Carbon::today())
            ->select(DB::raw('SUM(total_amount - IFNULL(discount_amount, 0)) as revenue'))
            ->value('revenue');

        return response()->json([
            'revenue' => $revenue ?? 0
        ]);
    }

    // public function todayRevenue()
    // {
    //     $revenue = Order::where('status', 'paid')
    //         ->whereDate('created_at', Carbon::today())
    //         ->select(DB::raw('SUM(total_amount - IFNULL(discount_amount, 0)) as revenue'))
    //         ->value('revenue');

    //     return response()->json([
    //         'revenue' => $revenue ?? 0
    //     ]);
    // }

    public function revenueByDate(Request $request)
    {
        $request->validate([
            'date' => 'required|date'
        ]);

        $date = Carbon::parse($request->date);

        $revenue = Bill::where('payment_status', 'paid')
            ->whereDate('created_at', $date)
            ->select(DB::raw('SUM(total_amount - IFNULL(discount_amount, 0)) as revenue'))
            ->value('revenue');

        return response()->json([
            'date'    => $date->toDateString(),
            'revenue' => $revenue ?? 0
        ]);
    }
    public function revenueByRange(Request $request)
    {
        $request->validate([
            'from' => 'required|date',
            'to'   => 'required|date|after_or_equal:from'
        ]);

        $from = Carbon::parse($request->from)->startOfDay();
        $to   = Carbon::parse($request->to)->endOfDay();

        $revenue = Bill::where('payment_status', 'paid')
            ->whereBetween('created_at', [$from, $to])
            ->select(DB::raw('SUM(total_amount - IFNULL(discount_amount, 0)) as revenue'))
            ->value('revenue');

        return response()->json([
            'from' => $from->toDateString(),
            'to' => $to->toDateString(),
            'revenue' => $revenue ?? 0
        ]);
    }
}
