"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/app/context/cartContext";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem } = useCart();

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[10000]" role="dialog" aria-modal="true" aria-label="Giỏ hàng">
      <button className="absolute inset-0 bg-black/60" onClick={() => setIsOpen(false)} aria-label="Đóng giỏ hàng" />
      <aside className="absolute bottom-0 right-0 top-0 flex w-full max-w-md flex-col bg-white text-black shadow-2xl">
        <header className="flex items-center justify-between border-b px-5 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5" />
            <h2 className="text-xl font-extrabold">Giỏ hàng</h2>
            <span className="rounded-full bg-black px-2 py-0.5 text-xs text-white">{items.length}</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="rounded-full p-2 hover:bg-gray-100" aria-label="Đóng">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-gray-500">
              <ShoppingBag className="mb-4 h-12 w-12" />
              <p className="font-bold text-black">Giỏ hàng đang trống</p>
              <p className="mt-2 text-sm">Thêm sản phẩm để tạo yêu cầu đặt hàng.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.productId} className="flex gap-3 rounded-xl border p-3">
                  <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 font-bold">{item.name}</p>
                    <p className="mt-1 text-sm font-semibold text-blue-600">{item.priceLabel}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-md border">
                        <button className="p-1.5" onClick={() => updateQuantity(item.productId, item.quantity - 1)} aria-label="Giảm số lượng"><Minus className="h-4 w-4" /></button>
                        <span className="min-w-[34px] text-center text-sm font-bold">{item.quantity}</span>
                        <button className="p-1.5" onClick={() => updateQuantity(item.productId, item.quantity + 1)} aria-label="Tăng số lượng"><Plus className="h-4 w-4" /></button>
                      </div>
                      <button onClick={() => removeItem(item.productId)} className="p-2 text-red-500" aria-label="Xóa sản phẩm"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t p-5">
            <div className="mb-4 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-900">
              Giá sản phẩm sẽ được nhân viên xác nhận trước khi thanh toán.
            </div>
            <Link href="/checkout" onClick={() => setIsOpen(false)} className="flex w-full items-center justify-center rounded-lg bg-black px-5 py-4 font-extrabold text-white hover:bg-blue-600">
              Tiến hành đặt hàng
            </Link>
          </footer>
        )}
      </aside>
    </div>
  );
}
