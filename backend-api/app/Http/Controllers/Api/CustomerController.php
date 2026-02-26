<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Customer;

class CustomerController extends Controller
{
    // LIST
    public function index()
    {
        return response()->json(Customer::orderBy('created_at', 'desc')->get());
    }

    // CREATE
    public function store(Request $request)
    {
        $data = $request->validate([
            'name'   => 'required|string',
            'phone'  => 'required|string',
            'day'    => 'required|date',
            'time'   => 'required',
            'people' => 'required|integer|min:1',
            'note'   => 'nullable|string',
        ]);

        $customer = Customer::create($data);

        return response()->json([
            'status' => true,
            'message' => 'Đặt chỗ thành công',
            'data' => $customer
        ]);
    }

    // SHOW (GET 1 khách hàng)
    public function show($id)
    {
        $customer = Customer::find($id);
        if (!$customer) {
            return response()->json(['message' => 'Không tìm thấy'], 404);
        }
        return response()->json($customer);
    }

    // UPDATE
    public function update(Request $request, $id)
    {
        $customer = Customer::find($id);
        if (!$customer) {
            return response()->json(['message' => 'Không tìm thấy'], 404);
        }

        $data = $request->validate([
            'name'   => 'sometimes|string',
            'phone'  => 'sometimes|string',
            'day'    => 'sometimes|date',
            'time'   => 'sometimes',
            'people' => 'sometimes|integer|min:1',
            'note'   => 'nullable|string',
        ]);

        $customer->update($data);

        return response()->json([
            'status' => true,
            'message' => 'Cập nhật thành công',
            'data' => $customer
        ]);
    }

    // DELETE
    public function destroy($id)
    {
        $customer = Customer::find($id);
        if (!$customer) {
            return response()->json(['message' => 'Không tìm thấy'], 404);
        }

        $customer->delete();

        return response()->json(['message' => 'Xóa thành công']);
    }
}
