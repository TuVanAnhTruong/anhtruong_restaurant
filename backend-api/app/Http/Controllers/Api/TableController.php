<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Table;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use App\Models\Order;

class TableController extends Controller
{
    // Lấy danh sách bàn
    public function index()
    {
        return response()->json(Table::all());
    }

    // Tạo bàn mới
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'table_name' => 'required|string|max:255',
            'status' => 'required|in:available,reserved,occupied',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $table = Table::create($request->all());

        return response()->json(['message' => 'Tạo bàn thành công', 'data' => $table]);
    }

    // Lấy chi tiết 1 bàn
    public function show($id)
    {
        $table = Table::find($id);

        if (!$table) {
            return response()->json(['message' => 'Không tìm thấy bàn'], 404);
        }

        return response()->json($table);
    }

    // Cập nhật bàn
    public function update(Request $request, $id)
    {
        $table = Table::find($id);

        if (!$table) {
            return response()->json(['message' => 'Không tìm thấy bàn'], 404);
        }

        $validator = Validator::make($request->all(), [
            'table_name' => 'sometimes|string|max:255',
            'status' => 'sometimes|in:available,reserved,occupied',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $table->update($request->all());

        return response()->json(['message' => 'Cập nhật thành công', 'data' => $table]);
    }

    // Xóa bàn
    public function destroy($id)
    {
        $table = Table::find($id);

        if (!$table) {
            return response()->json(['message' => 'Không tìm thấy bàn'], 404);
        }

        $table->delete();

        return response()->json(['message' => 'Xóa bàn thành công']);
    }

    public function occupy($id)
    {
        $table = Table::findOrFail($id);

        // chỉ cho ngồi khi bàn trống hoặc đã reserve
        if (!in_array($table->status, ['available', 'reserved'])) {
            return response()->json([
                'message' => 'Bàn đang được sử dụng'
            ], 422);
        }

        $table->update(['status' => 'occupied']);

        return response()->json([
            'message' => 'Bàn đã có khách',
            'data' => $table
        ]);
    }
    public function cancel($id)
    {
        $table = Table::findOrFail($id);

        DB::transaction(function () use ($table) {

            // 1. Trả bàn về available
            $table->update(['status' => 'available']);

            // 2. Hủy order đang mở (nếu có)
            Order::where('table_id', $table->id)
                ->whereIn('status', ['pending', 'cooking', 'done'])
                ->update(['status' => 'cancelled']);
        });

        return response()->json([
            'message' => 'Đã hủy bàn',
            'data' => $table
        ]);
    }
}
