<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Table;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReservationController extends Controller
{
    // GET LIST
    public function index()
    {
        return response()->json(
            Reservation::with(['customer', 'table'])->latest()->get()
        );
    }

    // CREATE
    public function store(Request $request)
    {
        $data = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'table_id' => 'required|exists:tables,id',
            'reservation_item' => 'nullable|array',
            'guest_count' => 'required|integer|min:1',
            'status' => 'nullable|in:pending,confirm,cancelled',
        ]);

        $table = Table::findOrFail($data['table_id']);

        //Bàn đã bị giữ / có khách
        if (in_array($table->status, ['reserved', 'occupied'])) {
            return response()->json([
                'message' => 'Bàn này đang được sử dụng, không thể đặt'
            ], 422);
        }

        DB::transaction(function () use ($data, $table, &$reservation) {

            $reservation = Reservation::create($data);

            // Confirm → giữ bàn
            if (($data['status'] ?? 'pending') === 'confirm') {
                $table->update(['status' => 'reserved']);
            }
        });

        return response()->json([
            'message' => 'Created successfully',
            'data' => $reservation
        ], 201);
    }

    // GET 1 ITEM
    public function show($id)
    {
        return Reservation::with(['customer', 'table'])->findOrFail($id);
    }

    // UPDATE
    public function update(Request $request, $id)
    {
        $reservation = Reservation::findOrFail($id);
        $data = $request->validate(['customer_id' => 'required|exists:customers,id', 'table_id' => 'required|exists:tables,id', 'reservation_item' => 'nullable|array', 'guest_count' => 'required|integer|min:1', 'status' => 'nullable|in:pending,confirm,cancelled',]);
        $table = Table::findOrFail($reservation->table_id);
        //Chặn confirm nếu bàn đã bị giữ 
        if ($data['status'] === 'confirm' && $table->status !== 'available') {
            return response()->json(['message' => 'Bàn này đã được giữ hoặc đang có khách'], 422);
        }
        DB::transaction(function () use ($reservation, $data, $table) {
            $reservation->update($data);
            if ($data['status'] === 'confirm') {
                $table->update(['status' => 'reserved']);
            }
            if ($data['status'] === 'cancelled') {
                $table->update(['status' => 'available']);
            }
        });
        return response()->json(['message' => 'Updated', 'data' => $reservation]);
    }


    // DELETE
    public function destroy($id)
    {
        $reservation = Reservation::findOrFail($id);

        DB::transaction(function () use ($reservation) {

            // Trả bàn về available
            Table::where('id', $reservation->table_id)
                ->update(['status' => 'available']);

            $reservation->delete();
        });

        return response()->json(['message' => 'Deleted']);
    }
}
