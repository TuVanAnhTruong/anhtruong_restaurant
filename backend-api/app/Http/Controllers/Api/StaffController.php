<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Staff;
use Illuminate\Support\Facades\Validator;


class StaffController extends Controller
{
    // Lấy danh sách staff
    public function index()
    {
        return response()->json(
            Staff::with('user')->get()
        );
    }

    // Tạo staff mới
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
            'position' => 'required|in:phục vụ,thu ngân',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $staff = Staff::create($request->all());

        return response()->json([
            'message' => 'Tạo nhân viên thành công',
            'data' => $staff
        ]);
    }

    // Lấy chi tiết staff
    public function show($id)
    {
        $staff = Staff::with('user')->find($id);

        if (!$staff) {
            return response()->json(['message' => 'Không tìm thấy nhân viên'], 404);
        }

        return response()->json($staff);
    }

    // Cập nhật staff
    public function update(Request $request, $id)
    {
        $staff = Staff::find($id);

        if (!$staff) {
            return response()->json(['message' => 'Không tìm thấy nhân viên'], 404);
        }

        $validator = Validator::make($request->all(), [
            'user_id' => 'sometimes|exists:users,id',
            'position' => 'sometimes|in:phục vụ,thu ngân',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $staff->update($request->all());

        return response()->json([
            'message' => 'Cập nhật thành công',
            'data' => $staff
        ]);
    }

    // Xóa staff
    public function destroy($id)
    {
        $staff = Staff::find($id);

        if (!$staff) {
            return response()->json(['message' => 'Không tìm thấy nhân viên'], 404);
        }

        $staff->delete();

        return response()->json(['message' => 'Xóa nhân viên thành công']);
    }
}
