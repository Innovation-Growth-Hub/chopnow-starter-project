"use client";

import { useState } from "react";
import CheckoutModal from "@/components/CheckoutModal";

export default function OrderTray({ trayItems = [], onUpdateQuantity, onClearTray }) {
  const [receipt, setReceipt] = useState(null);
  const [orderNumber, setOrderNumber] = useState(1001);

  const subtotal = trayItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryFee = trayItems.length > 0 ? 1000 : 0;
  const discount = subtotal >= 10000 ? subtotal * 0.1 : 0;
  const grandTotal = subtotal + deliveryFee - discount;

  const handleCheckout = () => {
    if (trayItems.length === 0) return;

    const maxPrepTime = Math.max(
      ...trayItems.map((item) => item.prepTimeMins || 15)
    );
    const orderId = `CN-${orderNumber}`;
    setOrderNumber((prev) => prev + 1);

    setReceipt({
      orderId,
      items: trayItems.map((item) => ({ ...item })),
      subtotal,
      deliveryFee,
      discount,
      grandTotal,
      estimatedMinutesMin: maxPrepTime + 15,
      estimatedMinutesMax: maxPrepTime + 25,
    });

    onClearTray?.();
  };

  return (
    <>
      <aside className="bg-white rounded-xl border border-slate-100 p-5 sticky top-24 shadow-xs transition-all duration-300">
      <div className="flex justify-between items-center pb-3 mb-4">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-xl text-slate-800">Your Order Tray</h2>
          {trayItems.length > 0 && (
            <span className="inline-flex items-center justify-center rounded-full bg-orange-100 text-orange-700 text-xs font-bold px-2 py-0.5 animate-fade-in">
              {trayItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          )}
        </div>
        {trayItems.length > 0 && (
          <button
            onClick={onClearTray}
            className="text-xs text-red-600 hover:underline font-medium cursor-pointer active:scale-95 transition"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Empty State vs. Tray Items */}
      {trayItems.length === 0 ? (
        <div className="text-center py-10 text-slate-400">
          <p className="text-sm">Your tray is currently empty.</p>
          <p className="text-xs mt-1">Click &ldquo;+ Add to Tray&rdquo; on any available meal!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* TODO 4: Map through `trayItems` and display each item's name, price, 
              and quantity buttons (- and +) that trigger `onUpdateQuantity` */}
          <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
            {trayItems.map((item) => (
              <div
                key={item.id}
                className="animate-slide-in-right flex justify-between items-center bg-slate-50 p-3 rounded-lg transition hover:bg-slate-100/80"
              >
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">{item.name}</h4>
                  <p className="text-xs text-slate-500">
                    ₦{item.price.toLocaleString()} x {item.quantity}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="w-7 h-7 rounded bg-slate-200 hover:bg-slate-300 active:scale-90 font-bold text-sm transition cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-sm font-semibold w-5 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="w-7 h-7 rounded bg-orange-100 text-orange-700 hover:bg-orange-200 active:scale-90 font-bold text-sm transition cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Breakdown */}
          <div className="border-t border-slate-200 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee</span>
              <span>₦{deliveryFee.toLocaleString()}</span>
            </div>
            {discount > 0 && (
              <div className="animate-fade-in-up flex justify-between text-green-600 font-medium">
                <span>10% Promo Discount (Orders ₦10k+)</span>
                <span>-₦{discount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between font-extrabold text-base text-slate-900 border-t border-slate-200 pt-2">
              <span>Total</span>
              <span>₦{grandTotal.toLocaleString()}</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full bg-green-600 hover:bg-green-700 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] text-white font-bold py-3 rounded-lg transition-all duration-200 cursor-pointer"
          >
            Checkout Now
          </button>
        </div>
      )}
    </aside>

    <CheckoutModal receipt={receipt} onClose={() => setReceipt(null)} />
  </>
  );
}