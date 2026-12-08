"use client";

export default function CheckoutModal({ receipt, onClose }) {
  if (!receipt) return null;

  const {
    orderId,
    items,
    subtotal,
    deliveryFee,
    discount,
    grandTotal,
    estimatedMinutesMin,
    estimatedMinutesMax,
  } = receipt;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="animate-check-pop flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
            <div>
              <h2
                id="checkout-modal-title"
                className="text-xl font-bold text-slate-900"
              >
                Order Receipt
              </h2>
              <p className="text-xs text-slate-500">Order #{orderId}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close receipt"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Estimated Delivery Banner */}
        <div className="mb-5 rounded-xl bg-orange-50 border border-orange-100 px-4 py-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide text-orange-700">
            Estimated Delivery
          </span>
          <span className="text-sm font-bold text-orange-800">
            {estimatedMinutesMin}–{estimatedMinutesMax} mins
          </span>
        </div>

        {/* Ordered Items */}
        <div className="max-h-52 overflow-y-auto space-y-2.5 border-b border-slate-200 pb-4 mb-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <div className="text-slate-700">
                <span className="font-semibold text-slate-900">
                  {item.quantity}×
                </span>{" "}
                {item.name}
              </div>
              <span className="font-medium text-slate-800 shrink-0">
                ₦{(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        {/* Price Breakdown */}
        <div className="space-y-2 text-sm mb-6">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>₦{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Delivery Fee</span>
            <span>₦{deliveryFee.toLocaleString()}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between font-medium text-green-600">
              <span>10% Promo Discount</span>
              <span>-₦{discount.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
            <span>Total Paid</span>
            <span>₦{grandTotal.toLocaleString()}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-xl bg-orange-600 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-orange-700 hover:shadow-md active:scale-[0.98] cursor-pointer"
        >
          Back to Menu
        </button>
      </div>
    </div>
  );
}
