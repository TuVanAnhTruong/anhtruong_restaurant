@extends('layout')

@section('content')
<section class="p-6 overflow-auto flex-1 bg-gray-50 min-h-screen">
    <div class="bg-white rounded-xl shadow-md p-6">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                      d="M3 3h18M9 8h12M9 13h12M9 18h12M4 8h.01M4 13h.01M4 18h.01" />
            </svg>
            Chi tiết đơn hàng
        </h2>

        @php
            $orderdetails = $order->details;
            $user = $order->user;
        @endphp

        {{-- Thông tin khách hàng --}}
        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
            <h3 class="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                          d="M5.121 17.804A8.966 8.966 0 0112 15c2.22 0 4.247.805 5.879 2.146M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Thông tin khách hàng
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-gray-700">
                <div>Họ tên: <strong>{{ $user?->name ?? 'N/A' }}</strong></div>
                <div>Email: <strong>{{ $user?->email ?? 'N/A' }}</strong></div>
                <div>Điện thoại: <strong>{{ $user?->phone ?? 'N/A' }}</strong></div>
                <div>Địa chỉ: <strong>{{ $order?->address ?? 'N/A' }}</strong></div>
            </div>
        </div>

        {{-- Bảng sản phẩm --}}
        <div class="overflow-x-auto">
            <table class="min-w-full text-sm text-gray-700 border border-gray-200 rounded-lg overflow-hidden">
                <thead class="bg-indigo-50 text-indigo-700 uppercase text-xs font-semibold">
                    <tr>
                        <th class="px-4 py-3 border border-gray-200 text-center w-10">#</th>
                        <th class="px-4 py-3 border border-gray-200 text-left">Tên sản phẩm</th>
                        <th class="px-4 py-3 border border-gray-200 text-center">Hình ảnh</th>
                        <th class="px-4 py-3 border border-gray-200 text-center">Số lượng</th>
                        <th class="px-4 py-3 border border-gray-200 text-right">Giá tiền</th>
                        <th class="px-4 py-3 border border-gray-200 text-right">Tổng giá tiền</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                    @foreach ($orderdetails as $item)
                        <tr class="hover:bg-gray-50 transition">
                            <td class="px-4 py-2 text-center text-gray-500">{{ $item->id }}</td>
                            <td class="px-4 py-2">{{ $item->product?->name ?? 'N/A' }}</td>
                            <td class="px-4 py-2 text-center">
                                @if ($item->product?->image_url)
                                    <img src="{{ asset('storage/' . $item->product->image_url) }}"
                                    alt="{{ $item->product?->name }}"
                                     class="w-14 h-14 object-cover rounded-md border border-gray-200 mx-auto shadow-sm">
                                @else
                                    <span class="text-gray-400 italic">Không có ảnh</span>
                                @endif
                            </td>

                            <td class="px-4 py-2 text-center">{{ $item->quantity }}</td>
                            <td class="px-4 py-2 text-right">
                                {{ number_format($item->product?->price ?? 0, 0, ',', '.') }} ₫
                            </td>
                            <td class="px-4 py-2 text-right font-medium text-gray-800">
                                {{ number_format($item->quantity * ($item->product?->price ?? 0), 0, ',', '.') }} ₫
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>

        {{-- Tổng cộng --}}
        @php
            $total = $orderdetails->sum(fn($i) => $i->quantity * ($i->product?->price ?? 0));
        @endphp

        <div class="mt-6 text-right">
            <div class="text-lg font-semibold text-gray-800">
                Tổng cộng: <span class="text-indigo-600 text-xl">{{ number_format($total, 0, ',', '.') }} ₫</span>
            </div>
        </div>
    </div>
</section>
@endsection
