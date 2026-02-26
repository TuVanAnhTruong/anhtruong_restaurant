<?php

namespace App\Http\Controllers\Api;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Bill;
use App\Models\BillItem;
use Illuminate\Support\Facades\DB;
use App\Models\Table;
use App\Models\Voucher;


class OrderController extends Controller
{
    // Lấy danh sách đơn hàng
    // public function index()
    // {
    //     $orders = Order::with(['items', 'table'])
    //         ->orderBy('created_at', 'desc')
    //         ->get();

    //     return response()->json($orders);
    // }

    public function index()
    {
        $orders = Order::with([
            'items.product', // 👈 LOAD SẢN PHẨM
            'table'
        ])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($orders);
    }
    // Chuyển món xuống bếp
    public function sendToKitchen($orderId)
    {
        $order = Order::findOrFail($orderId);

        OrderItem::where('order_id', $order->id)
            ->where('status', 'pending')
            ->update(['status' => 'cooking']);

        return response()->json([
            'message' => 'Đã chuyển món xuống bếp'
        ]);
    }



    // Tạo đơn hàng mới
    public function store(Request $request)
    {
        $data = $request->validate([
            'table_id' => 'required|exists:tables,id',
            'total_amount' => 'required|numeric|min:0',
            'status' => 'nullable|in:pending,cooking,done,paid',
        ]);

        $order = Order::create($data);

        return response()->json([
            'message' => 'Order created successfully',
            'order' => $order
        ]);
    }

    // Cập nhật trạng thái đơn hàng
    public function update(Request $request, $id)
    {
        $order = Order::findOrFail($id);

        $request->validate([
            'status' => 'required|in:pending,cooking,done,paid',
        ]);

        $order->status = $request->status;
        $order->save();

        return response()->json([
            'message' => 'Order status updated',
            'order' => $order
        ]);
    }
    // public function removeItem($orderId, $productId)
    // {
    //     $item = OrderItem::where('order_id', $orderId)
    //         ->where('product_id', $productId)
    //         ->first();

    //     if (!$item) {
    //         return response()->json(['message' => 'Item không tồn tại'], 404);
    //     }

    //     $order = $item->order;

    //     // Trừ tiền order
    //     $order->total_amount -= $item->subtotal;
    //     $order->save();

    //     $item->delete();

    //     return response()->json(['message' => 'Đã xóa món']);
    // }
    public function removeItem($orderId, $productId)
    {
        $item = OrderItem::where('order_id', $orderId)
            ->where('product_id', $productId)
            ->first();

        if (!$item) {
            return response()->json([
                'message' => 'Item không tồn tại'
            ], 404);
        }

        // ❌ Không cho xóa món đã hoàn thành
        if ($item->status === 'done') {
            return response()->json([
                'message' => 'Món đã hoàn thành, không thể xóa'
            ], 400);
        }

        // ❌ Không cho xóa món đang nấu (khuyến nghị)
        if ($item->status === 'cooking') {
            return response()->json([
                'message' => 'Món đang nấu, không thể xóa'
            ], 400);
        }

        $order = $item->order;

        // Trừ tiền order
        $order->total_amount -= $item->subtotal;
        if ($order->total_amount < 0) {
            $order->total_amount = 0;
        }
        $order->save();

        $item->delete();

        return response()->json([
            'message' => 'Đã xóa món',
            'order_total' => $order->total_amount
        ]);
    }


    // Xem chi tiết 1 đơn hàng kèm items
    public function show($id)
    {
        $order = Order::with(['items', 'items.product', 'table'])
            ->findOrFail($id);

        return response()->json($order);
    }

    // Thêm order_item vào order
    // public function addItem(Request $request, $id)
    // {
    //     $order = Order::findOrFail($id);

    //     $data = $request->validate([
    //         'product_id' => 'required|exists:products,id',
    //         'quantity' => 'required|integer|min:1',
    //         'price' => 'required|numeric|min:0',
    //     ]);

    //     // 🔎 Tìm món đã tồn tại trong order (CHƯA BỊ HỦY)
    //     $item = OrderItem::where('order_id', $order->id)
    //         ->where('product_id', $data['product_id'])
    //         ->where('status', '!=', 'canceled')
    //         ->first();

    //     if ($item) {
    //         // 👉 ĐÃ CÓ → tăng số lượng
    //         $item->quantity += $data['quantity'];
    //         $item->subtotal = $item->quantity * $item->price;
    //         $item->save();
    //     } else {
    //         // 👉 CHƯA CÓ → tạo mới
    //         $item = OrderItem::create([
    //             'order_id' => $order->id,
    //             'product_id' => $data['product_id'],
    //             'quantity' => $data['quantity'],
    //             'price' => $data['price'],
    //             'subtotal' => $data['quantity'] * $data['price'],
    //             'status' => 'pending',
    //         ]);
    //     }

    //     // 🔄 Cập nhật lại tổng tiền order (CHUẨN, KHÔNG CỘNG TAY)
    //     $order->total_amount = OrderItem::where('order_id', $order->id)
    //         ->where('status', '!=', 'canceled')
    //         ->sum('subtotal');

    //     $order->save();
    //     // 🔥 FIX 1 BỔ SUNG: có món → bàn phải occupied
    //     Table::where('id', $order->table_id)
    //         ->where('status', '!=', 'occupied')
    //         ->update(['status' => 'occupied']);

    //     return response()->json([
    //         'item' => $item,
    //         'order_total' => $order->total_amount
    //     ]);
    // }
    public function addItem(Request $request, $id)
    {
        $order = Order::findOrFail($id);

        $data = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
        ]);

        // 🔥 GỘP KHI pending HOẶC cooking
        $item = OrderItem::where('order_id', $order->id)
            ->where('product_id', $data['product_id'])
            // ->whereIn('status', ['pending', 'cooking'])
            ->whereIn('status', ['pending'])
            ->first();

        if ($item) {
            // 👉 gộp chung
            $item->quantity += $data['quantity'];
            $item->subtotal = $item->quantity * $item->price;
            $item->save();
        } else {
            // 👉 chỉ done / canceled mới tạo item mới
            $item = OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $data['product_id'],
                'quantity' => $data['quantity'],
                'price' => $data['price'],
                'subtotal' => $data['quantity'] * $data['price'],
                'status' => 'pending',
            ]);
        }

        // 🔄 cập nhật tổng tiền
        $order->total_amount = OrderItem::where('order_id', $order->id)
            ->where('status', '!=', 'canceled')
            ->sum('subtotal');

        $order->save();

        Table::where('id', $order->table_id)
            ->where('status', '!=', 'occupied')
            ->update(['status' => 'occupied']);

        return response()->json([
            'item' => $item,
            'order_total' => $order->total_amount
        ]);
    }

    // Lấy hoặc tạo order đang mở theo table
    public function openOrder(Request $request)
    {
        $request->validate([
            'table_id' => 'required|exists:tables,id'
        ]);

        $order = Order::where('table_id', $request->table_id)
            ->whereIn('status', ['pending', 'cooking', 'done'])
            ->with(['items.product', 'table'])
            ->first();
        if (!$order) {
            $order = Order::create([
                'table_id' => $request->table_id,
                'total_amount' => 0,
                'status' => 'pending'
            ]);
        }

        // 🔥 FIX QUYẾT ĐỊNH:
        // 👉 CÓ ORDER (mới hay cũ) = KHÁCH ĐÃ NGỒI → BÀN PHẢI ĐỎ
        Table::where('id', $request->table_id)
            ->update(['status' => 'occupied']);

        return response()->json($order);
    }
    // ❌ HỦY BÀN / HỦY ORDER
    public function cancelOrder($id)
    {
        return DB::transaction(function () use ($id) {

            $order = Order::with('items')->findOrFail($id);

            // ❌ Không cho hủy nếu đã thanh toán
            if ($order->status === 'paid') {
                return response()->json([
                    'message' => 'Order đã thanh toán, không thể hủy'
                ], 400);
            }

            // ❌ NẾU CÓ MÓN → KHÔNG CHO HỦY
            if ($order->items->count() > 0) {
                return response()->json([
                    'message' => 'Bàn đã có món, không thể hủy'
                ], 400);
            }

            // ✅ HỦY ORDER
            $order->update([
                'status' => 'canceled',
                'total_amount' => 0
            ]);

            // ✅ TRẢ BÀN
            Table::where('id', $order->table_id)
                ->update(['status' => 'available']);

            return response()->json([
                'message' => 'Đã hủy bàn thành công'
            ]);
        });
    }



    // Thanh toán tiền mặt
    public function payCash(Request $request, $id)
    {
        return DB::transaction(function () use ($request, $id) {

            $request->validate([
                'staff_id' => 'required|exists:staff,id',
                'voucher_id' => 'nullable|exists:vouchers,id',
                'discount_amount' => 'nullable|numeric|min:0',
            ]);

            $order = Order::with('items.product')->findOrFail($id);

            if ($order->items->isEmpty()) {
                return response()->json([
                    'status' => false,
                    'message' => 'Order chưa có món'
                ], 400);
            }

            if ($order->status === 'paid') {
                return response()->json([
                    'status' => false,
                    'message' => 'Order đã thanh toán'
                ], 400);
            }

            if ($order->items->contains(fn($i) => in_array($i->status, ['pending', 'cooking']))) {
                return response()->json([
                    'status' => false,
                    'message' => 'Còn món đang nấu'
                ], 400);
            }

            $doneItems = $order->items->where('status', 'done');

            if ($doneItems->isEmpty()) {
                return response()->json([
                    'status' => false,
                    'message' => 'Không có món hoàn thành'
                ], 400);
            }

            // ✅ TIỀN GỐC
            $totalAmount = $doneItems->sum(fn($i) => $i->price * $i->quantity);

            // ✅ TIỀN GIẢM
            $discountAmount = min($request->discount_amount ?? 0, $totalAmount);

            // ✅ TIỀN PHẢI THU
            $finalAmount = $totalAmount - $discountAmount;

            // ✅ TẠO BILL (PHẢI LƯU FINAL_AMOUNT)
            $bill = Bill::create([
                'table_id'        => $order->table_id,
                'staff_id'        => $request->staff_id,
                'total_amount'    => $totalAmount,
                'voucher_id'      => $request->voucher_id,
                'discount_amount' => $discountAmount,
                'final_amount'    => $finalAmount, // 🔥 FIX QUAN TRỌNG
                'payment_method'  => 'cash',
                'payment_status'  => 'paid',
            ]);

            // ✅ COPY BILL ITEMS
            foreach ($doneItems as $item) {
                BillItem::create([
                    'bill_id'    => $bill->id,
                    'product_id' => $item->product_id,
                    'quantity'   => $item->quantity,
                    'price'      => $item->price,
                ]);
            }

            // ✅ TĂNG SỐ LẦN DÙNG VOUCHER
            if ($request->voucher_id) {
                Voucher::where('id', $request->voucher_id)->increment('used_count');
            }

            // ✅ UPDATE ORDER (LƯU FINAL_AMOUNT ĐỂ QUẢN LÝ XEM)
            $order->update([
                'status'          => 'paid',
                'voucher_id'      => $request->voucher_id,
                'discount_amount' => $discountAmount,
                'final_amount'    => $finalAmount, // 🔥 FIX
            ]);

            // ✅ TRẢ BÀN
            Table::where('id', $order->table_id)
                ->update(['status' => 'available']);

            return response()->json([
                'status'        => true,
                'message'       => 'Thanh toán thành công',
                'bill_id'       => $bill->id,
                'total_amount'  => $totalAmount,
                'discount'      => $discountAmount,
                'final_amount'  => $finalAmount,
            ]);
        });
    }




    // public function payCash($id)
    // {
    //     $order = Order::with('items')->findOrFail($id);

    //     if ($order->items->count() === 0) {
    //         return response()->json([
    //             'status' => false,
    //             'message' => 'Order chưa có món'
    //         ], 400);
    //     }

    //     if ($order->status === 'paid') {
    //         return response()->json([
    //             'status' => false,
    //             'message' => 'Order đã thanh toán'
    //         ], 400);
    //     }

    //     $order->status = 'paid';

    //     // Nếu sau này có cột payment_method thì mở dòng này
    //     // $order->payment_method = 'cash';

    //     // Nếu có cột paid_at
    //     // $order->paid_at = now();

    //     $order->save();

    //     return response()->json([
    //         'status' => true,
    //         'message' => 'Thanh toán tiền mặt thành công',
    //         'order' => $order
    //     ]);
    // }
    //Thanh toán vnpay
    public function payWithVnpay($id)
    {
        $order = Order::with('items')->findOrFail($id);

        if ($order->items->count() === 0) {
            return response()->json(['message' => 'Order chưa có món'], 400);
        }

        $vnp_TmnCode    = config('services.vnpay.tmn_code');
        $vnp_HashSecret = config('services.vnpay.hash_secret');
        $vnp_Url        = config('services.vnpay.url');
        $vnp_Returnurl  = config('services.vnpay.return_url');

        $amount = (int) round(floatval($order->total_amount) * 100);

        $inputData = [
            "vnp_Version"        => "2.1.0",
            "vnp_Command"        => "pay",
            "vnp_TmnCode"        => $vnp_TmnCode,
            "vnp_Amount"         => $amount,
            "vnp_CurrCode"       => "VND",
            "vnp_TxnRef"         => (string) $order->id,
            "vnp_OrderInfo"      => "Thanh_toan_don_hang_" . $order->id,
            "vnp_OrderType"      => "billpayment",
            "vnp_Locale"         => "vn",
            "vnp_ReturnUrl"      => $vnp_Returnurl,
            "vnp_IpAddr"         => request()->ip(),
            "vnp_CreateDate"     => date('YmdHis'),
            "vnp_SecureHashType" => "HmacSHA512",
            //"vnp_BankCode" => "VCB",

        ];

        ksort($inputData);

        $hashData = "";
        foreach ($inputData as $key => $value) {
            if ($key !== 'vnp_SecureHashType') {
                $hashData .= $key . "=" . rawurlencode($value) . "&";
            }
        }
        $hashData = rtrim($hashData, "&");

        $vnpSecureHash = hash_hmac('sha512', $hashData, $vnp_HashSecret);

        $query = http_build_query($inputData, '', '&', PHP_QUERY_RFC3986);
        $payUrl = $vnp_Url . "?" . $query . "&vnp_SecureHash=" . $vnpSecureHash;

        return response()->json(['pay_url' => $payUrl]);
    }



    // Xử lý trả về từ VNPAY
    public function vnpayReturn(Request $request)
    {
        $vnp_HashSecret = config('services.vnpay.hash_secret');
        $inputData = $request->all();

        $vnp_SecureHash = $inputData['vnp_SecureHash'] ?? '';
        unset($inputData['vnp_SecureHash'], $inputData['vnp_SecureHashType']);

        ksort($inputData);

        $hashData = "";
        foreach ($inputData as $key => $value) {
            if (strpos($key, 'vnp_') === 0) {
                $hashData .= $key . "=" . rawurlencode($value) . "&";
            }
        }
        $hashData = rtrim($hashData, "&");

        $secureHash = hash_hmac('sha512', $hashData, $vnp_HashSecret);

        if ($secureHash !== $vnp_SecureHash) {
            return redirect('http://localhost:3000/staff?success=0');
        }

        if (($request->vnp_ResponseCode ?? '') === "00") {
            $order = Order::find($request->vnp_TxnRef);
            if ($order) {
                $order->update(['status' => 'paid']);
            }
            return redirect('http://localhost:3000/staff?success=1');
        }

        return redirect('http://localhost:3000/staff?success=0');
        // if ($order) {
        //     $order->update(['status' => 'paid']);

        //     Table::where('id', $order->table_id)
        //         ->update(['status' => 'available']);
        // }
        // return redirect('http://localhost:3000/staff?success=1');
    }
}
