<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    protected $table = 'order_items';
    protected $fillable = [
        'order_id',
        'product_id',
        'quantity',
        'price',
        'subtotal',
        'status'
    ];

    // Quan hệ với order
    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    // Quan hệ với product
    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
