<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Table;

class Order extends Model
{
    protected $table = 'orders';

    protected $fillable = [
        'table_id',
        // 'customer_id',
        // 'staff_id',
        'total_amount',
        'status',
        'voucher_id',
        'discount_amount',
        'final_amount',
    ];

    // Quan hệ với bảng order_items
    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    // Quan hệ với khách hàng (nullable)
    // public function customer()
    // {
    //     return $this->belongsTo(Customer::class);
    // }

    // // Quan hệ với nhân viên (nullable)
    // public function staff()
    // {
    //     return $this->belongsTo(Staff::class);
    // }

    // Quan hệ với bàn
    public function table()
    {
        return $this->belongsTo(Table::class);
    }
    public function voucher()
    {
        return $this->belongsTo(Voucher::class);
    }
}
