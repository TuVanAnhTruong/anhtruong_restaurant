<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BannerController;
use App\Http\Controllers\Api\CategoryApiController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\TableController;
use App\Http\Controllers\Api\StaffController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\OrderItemController;
use App\Http\Controllers\Api\AdminDashboardController;
use App\Http\Controllers\Api\BillController;
use App\Http\Controllers\Api\VoucherController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\KitchenController;
// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');
//Route::get('banner-list', [BannerController::class, 'list']);
Route::get('/admin/dashboard', [AdminDashboardController::class, 'stats']);
Route::get('/admin/revenue-month', [AdminDashboardController::class, 'revenueByMonth']);
Route::get('/admin/revenue/today', [AdminDashboardController::class, 'todayRevenue']);
Route::get('/admin/revenue/date', [AdminDashboardController::class, 'revenueByDate']);
Route::get('/reports/revenue-by-staff', [BillController::class, 'revenueByStaff']);
Route::get('/admin/revenue/range', [AdminDashboardController::class, 'revenueByRange']);
Route::get(
    '/reports/revenue-by-staff-range',
    [BillController::class, 'revenueByStaffDailyRange']
);

Route::post('/pos/login', [AuthController::class, 'posLogin']);

//Category
Route::middleware('api')->group(function () {
    Route::get('category', [CategoryApiController::class, 'list']);
    Route::get('category/{id}', [CategoryApiController::class, 'show']);
    Route::post('category', [CategoryApiController::class, 'store']);
    Route::put('category/{id}', [CategoryApiController::class, 'update']);
    Route::delete('category/{id}', [CategoryApiController::class, 'destroy']);
});

//Product
Route::get('products', [ProductController::class, 'list']);
Route::get('products/{id}', [ProductController::class, 'show']);
Route::post('products', [ProductController::class, 'store']);
Route::put('products/{id}', [ProductController::class, 'update']);
Route::delete('products/{id}', [ProductController::class, 'destroy']);

//Users
Route::get('users', [UserController::class, 'list']);
Route::get('users/{id}', [UserController::class, 'show']);
Route::post('users', [UserController::class, 'store']);
Route::put('users/{id}', [UserController::class, 'update']);
Route::delete('users/{id}', [UserController::class, 'destroy']);
Route::post('/user-login', [UserController::class, 'login']);


//Table
Route::get('/tables', [TableController::class, 'index']);
Route::post('/tables', [TableController::class, 'store']);
Route::get('/tables/{id}', [TableController::class, 'show']);
Route::put('/tables/{id}', [TableController::class, 'update']);
Route::delete('/tables/{id}', [TableController::class, 'destroy']);
Route::post('/tables/{id}/occupy', [TableController::class, 'occupy']);
Route::post('/tables/{id}/cancel', [TableController::class, 'cancel']);

//Staff
Route::get('/staff', [StaffController::class, 'index']);
Route::post('/staff', [StaffController::class, 'store']);
Route::get('/staff/{id}', [StaffController::class, 'show']);
Route::put('/staff/{id}', [StaffController::class, 'update']);
Route::delete('/staff/{id}', [StaffController::class, 'destroy']);

//Customer
Route::get('/customer', [CustomerController::class, 'index']);
Route::post('/customer', [CustomerController::class, 'store']);
Route::get('/customer/{id}', [CustomerController::class, 'show']);
Route::put('/customer/{id}', [CustomerController::class, 'update']);
Route::delete('/customer/{id}', [CustomerController::class, 'destroy']);

//Reservation
Route::get('/reservation', [ReservationController::class, 'index']);
Route::post('/reservation', [ReservationController::class, 'store']);
Route::get('/reservation/{id}', [ReservationController::class, 'show']);
Route::put('/reservation/{id}', [ReservationController::class, 'update']);
Route::delete('/reservation/{id}', [ReservationController::class, 'destroy']);

//Order
Route::prefix('orders')->group(function () {
    Route::get('/', [OrderController::class, 'index']);           // Danh sách
    Route::get('{id}', [OrderController::class, 'show']);        // Chi tiết
    Route::post('/', [OrderController::class, 'store']);         // Tạo mới
    Route::put('{id}', [OrderController::class, 'update']);
    Route::post('{id}/pay-cash', [OrderController::class, 'payCash']);
    // Cập nhật status

    // Thêm order_item
    Route::post('{id}/items', [OrderController::class, 'addItem']);
});
Route::post('/orders/open', [OrderController::class, 'openOrder']);
Route::post('orders/{id}/pay-vnpay', [OrderController::class, 'payWithVnpay']);
Route::get('vnpay/return', [OrderController::class, 'vnpayReturn']);
Route::delete(
    '/orders/{orderId}/items/{productId}',
    [OrderController::class, 'removeItem']
);
Route::patch(
    'order-items/{id}/status',
    [OrderItemController::class, 'updateStatus']
);
Route::patch(
    'order-items/{id}/quantity',
    [OrderItemController::class, 'updateQuantity']
);
Route::post('/orders/{id}/send-kitchen', [OrderController::class, 'sendToKitchen']);
Route::post('/orders/{id}/cancel', [OrderController::class, 'cancelOrder']);
//Order_item
Route::prefix('orders/{order}/items')->group(function () {
    Route::get('/', [OrderItemController::class, 'index']);       // Danh sách món của order
    Route::post('/', [OrderItemController::class, 'store']);      // Thêm món
    Route::put('{item}', [OrderItemController::class, 'update']); // Cập nhật món
    Route::delete('{item}', [OrderItemController::class, 'destroy']); // Xóa món
});

//Bill
Route::get('bills', [BillController::class, 'index']);
Route::get('bills/{id}', [BillController::class, 'show']);
Route::post('bills', [BillController::class, 'store']);
Route::put('bills/{id}', [BillController::class, 'update']);
Route::delete('bills/{id}', [BillController::class, 'destroy']);

Route::post('/vouchers', [VoucherController::class, 'store']);
Route::post('/vouchers/apply', [VoucherController::class, 'apply']);

Route::get('/kitchen/items', [KitchenController::class, 'index']);
Route::post('/kitchen/items/{id}/cooking', [KitchenController::class, 'cooking']);
Route::post('/kitchen/items/{id}/done', [KitchenController::class, 'done']);
Route::get('/kitchen/history', [KitchenController::class, 'history']);



//Route::get('order-list/{userid}', [OrderController::class, 'list']);
Route::get('user-row', [UserController::class, 'row']);
Route::get('user-row/{id}', [UserController::class, 'row']);

// Route::get('product-row/{id}', [ProductController::class, 'row']);
// Route::get('product-featured', [ProductController::class, 'featured']);
// Route::get('product-popular', [ProductController::class, 'popular']);
// Route::get('/products/top-viewed', [ProductController::class, 'topViewed']);
// Route::get('/product-related/{id}', [ProductController::class, 'related']);
//Route::get('products/{id}', [ProductController::class, 'row']);


Route::post('/user-register', [UserController::class, 'register']);
Route::post('/users/{id}/avatar', [UserController::class, 'updateAvatar']);
Route::post('/change-password', [UserController::class, 'changePassword']);
Route::post('/order-create', [OrderController::class, 'create']);
Route::get('user/{id}/orders', [OrderController::class, 'getOrdersByUser']);
