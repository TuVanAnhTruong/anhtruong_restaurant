<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $table = 'users';

    protected $fillable = ['name', 'password', 'role', 'status', 'email', 'phone', 'address', 'avatar'];


    protected $hidden = [
        'password',
        'api_token',   // ẩn token khi trả về
    ];


    protected function casts(): array
    {
        return [
            // XÓA email_verified_at vì bảng không có
        ];
    }
}
