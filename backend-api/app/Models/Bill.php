<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Staff;
use App\Models\Table;
use App\Models\Voucher;
use App\Models\BillItem;

class Bill extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'table_id',
        'staff_id',
        'total_amount',
        'payment_method',
        'payment_status',
        'voucher_id',
        'discount_amount',
    ];

    public function table()
    {
        return $this->belongsTo(Table::class);
    }

    public function items()
    {
        return $this->hasMany(BillItem::class);
    }
    public function voucher()
    {
        return $this->belongsTo(Voucher::class);
    }

    public function staff()
    {
        return $this->belongsTo(Staff::class, 'staff_id');
    }
}
