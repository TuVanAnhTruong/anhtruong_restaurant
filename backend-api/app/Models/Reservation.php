<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    protected $table = 'reservations';

    protected $fillable = [
        'customer_id',
        'table_id',
        'reservation_item',
        'guest_count',
        'status',
    ];

    // Tự động cast JSON → array
    protected $casts = [
        'reservation_item' => 'array',
    ];

    // Relationships
    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customer_id', 'id'); // Phải là Customer::class
    }

    public function table()
    {
        return $this->belongsTo(Table::class, 'table_id', 'id');
    }
}
