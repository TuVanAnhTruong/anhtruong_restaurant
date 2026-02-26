<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function list()
    {
        $users = User::orderBy('created_at', 'desc')->get()->map(function ($user) {
            $user->avatar = $user->avatar
                ? asset('storage/' . $user->avatar)
                : null;

            return $user;
        });

        return response()->json($users);
    }

    public function show($id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['message' => 'Không tìm thấy user'], 404);
        }

        return response()->json($user);
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'name'     => 'required|string|max:255',
                'email'    => 'required|email|unique:users,email',
                'phone'    => 'nullable|string|max:20',
                'password' => 'required|string|min:6',
                'address'  => 'nullable|string',
                'country'  => 'nullable|string',
                'role'     => 'required|in:admin,staff',
                'status'   => 'nullable|in:active,inactive',
                'avatar'   => 'nullable|image|mimes:jpg,jpeg,png|max:2048'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'status' => false,
                    'errors' => $validator->errors()
                ], 422);
            }

            // Upload avatar
            $avatarPath = null;
            if ($request->hasFile('avatar')) {
                $avatarPath = $request->file('avatar')->store('images/users', 'public');
            }

            // Create User
            $user = User::create([
                'name'     => $request->name,
                'email'    => $request->email,
                'phone'    => $request->phone,
                'password' => sha1($request->password), // theo yêu cầu
                'address'  => $request->address,
                'country'  => $request->country,
                'role'     => $request->role,
                'status'   => $request->status ?? 'active',
                'avatar'   => $avatarPath,
            ]);

            return response()->json([
                'status'  => true,
                'message' => "User created successfully",
                'data'    => $user
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'error'  => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['message' => 'Không tìm thấy user'], 404);
        }

        // Validate
        $validator = Validator::make($request->all(), [
            'name'     => 'sometimes|string|max:255|unique:users,name,' . $id,
            'password' => 'sometimes|string|min:6',
            'role'     => 'sometimes|in:admin,staff',
            'status'   => 'sometimes|in:active,inactive',
            'email'    => 'nullable|email|unique:users,email,' . $id,
            'phone'    => 'nullable|string|unique:users,phone,' . $id,
            'address'  => 'nullable|string|max:1000',
            // avatar: accept uploaded file or string (url/filename)
            'avatar'   => 'nullable',
            'avatar_file' => 'nullable|file|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Cập nhật fields cơ bản
        if ($request->has('name'))     $user->name = $request->name;
        if ($request->has('password')) $user->password = sha1($request->password); // giữ SHA1 theo yêu cầu
        if ($request->has('role'))     $user->role = $request->role;
        if ($request->has('status'))   $user->status = $request->status;
        if ($request->has('email'))    $user->email = $request->email;
        if ($request->has('phone'))    $user->phone = $request->phone;
        if ($request->has('address'))  $user->address = $request->address;

        // Xử lý avatar:
        // - Nếu gửi file multipart với key "avatar_file", lưu file vào storage
        // - Nếu gửi trường "avatar" (string), gán thẳng (ví dụ URL hoặc tên file)
        if ($request->hasFile('avatar_file')) {
            // xóa avatar cũ nếu có và file tồn tại
            if ($user->avatar && file_exists(storage_path('app/public/avatars/' . $user->avatar))) {
                @unlink(storage_path('app/public/avatars/' . $user->avatar));
            }

            $file = $request->file('avatar_file');
            $fileName = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            $file->storeAs('public/avatars', $fileName);
            $user->avatar = $fileName;
        } elseif ($request->has('avatar')) {
            // có thể là URL hoặc filename, gán trực tiếp
            $user->avatar = $request->avatar;
        }

        $user->save();

        return response()->json([
            'message' => 'Update thành công',
            'data'    => $user
        ]);
    }

    public function destroy($id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['message' => 'Không tìm thấy user'], 404);
        }

        $user->delete();

        return response()->json([
            'message' => 'Xóa thành công'
        ]);
    }
    public function changePassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'old_password' => 'required|string',
            'new_password' => 'required|string|min:6',
        ]);

        $user = User::where('email', $request->email)
            ->where('password', sha1($request->old_password))
            ->first();

        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => 'Mật khẩu cũ không đúng hoặc email không tồn tại.',
            ], 401);
        }

        // ✅ Kiểm tra mật khẩu mới có trùng mật khẩu cũ không
        if (sha1($request->new_password) === $user->password) {
            return response()->json([
                'status' => false,
                'message' => 'Mật khẩu mới không được trùng với mật khẩu cũ.',
            ], 400);
        }

        // ✅ Lưu mật khẩu mới
        $user->password = sha1($request->new_password);
        $user->save();

        return response()->json([
            'status' => true,
            'message' => 'Đổi mật khẩu thành công!',
            'user' => $user,
        ]);
    }

    // Cập nhật ảnh đại diện
    public function updateAvatar(Request $request, $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['status' => false, 'message' => 'User not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'avatar' => 'required|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json(['status' => false, 'errors' => $validator->errors()], 422);
        }

        if ($request->hasFile('avatar')) {
            $file = $request->file('avatar');
            $path = $file->store('avatars', 'public');
            $user->avatar = $path;
            $user->save();

            return response()->json([
                'status' => true,
                'message' => 'Avatar updated successfully',
                'avatarUrl' => $path,
            ], 200);
        }

        return response()->json(['status' => false, 'message' => 'No image uploaded'], 400);
    }

    //Đăng kí
    public function register(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'name'     => 'required|string|max:255|unique:user,name',
                'email'    => 'nullable|email|unique:user,email',
                'phone'    => 'nullable|string|unique:user,phone',
                'password' => 'required|string|min:6',
                'address'  => 'nullable|string',
            ]);

            if ($validator->fails()) {
                return response()->json(['status' => false, 'errors' => $validator->errors()], 422);
            }

            $user = new User();
            $user->name     = $request->name;
            $user->email    = $request->email;
            $user->phone    = $request->phone;
            $user->address  = $request->address;
            $user->password = sha1($request->password); // SHA1 theo yêu cầu
            $user->save();

            return response()->json([
                'status'  => true,
                'message' => 'Register successful',
                'data'    => $user
            ], 201);
        } catch (\Exception $e) {
            return response()->json(['status' => false, 'error' => $e->getMessage()], 500);
        }
    }


    // Login
    public function login(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'name'     => 'required|string',
                'password' => 'required|string'
            ]);

            if ($validator->fails()) {
                return response()->json(['status' => false, 'errors' => $validator->errors()], 422);
            }

            $password = sha1($request->password);

            $user = User::where('name', $request->name)
                ->where('password', $password)
                ->first();

            if (!$user) {
                return response()->json(['status' => false, 'message' => 'Sai tài khoản hoặc mật khẩu'], 401);
            }

            if ($user->status !== 'active') {
                return response()->json(['status' => false, 'message' => 'Tài khoản bị khóa'], 403);
            }

            // 🔐 Tạo token ngẫu nhiên
            $token = bin2hex(random_bytes(40));  // --> token dài 80 ký tự

            // 🔐 Lưu vào DB
            $user->api_token = $token;
            $user->save();

            return response()->json([
                'status'  => true,
                'message' => 'Login thành công',
                'token'   => $token,
                'data'    => [
                    'id'     => $user->id,
                    'name'   => $user->name,
                    'role'   => $user->role,
                    'status' => $user->status,
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json(['status' => false, 'error' => $e->getMessage()], 500);
        }
    }
}
