<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Staff;

class AuthController extends Controller
{
    public function posLogin(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string'
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'message' => 'Email hoặc mật khẩu không đúng'
            ], 401);
        }


        $user = Auth::user();

        $staff = Staff::where('user_id', $user->id)->first();

        if (!$staff) {
            return response()->json([
                'message' => 'Tài khoản không phải nhân viên'
            ], 403);
        }

        return response()->json([
            'staff_id' => $staff->id,
            'name' => $user->name,
            'position' => $staff->position
        ]);
    }
}
