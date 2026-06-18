import React from "react";

export default function OrderSummary({
  orderAmount,
  deliveryFee,
  totalAmount,
  discount,
  finalAmount,
  appliedCoupon,
  onRemoveCoupon,
}) {
  const couponLabel =
    appliedCoupon?.type === "FLAT"
      ? `Flat ₹${appliedCoupon.value} OFF`
      : appliedCoupon
        ? `${appliedCoupon.value}% OFF up to ₹${appliedCoupon.value * 20}`
        : "";

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex flex-col gap-0">
      {/* ── Header ── */}
      <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
        {/* Shopping bag icon — matches PDF exactly */}
        <svg
          className="w-5 h-5 text-violet-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
        <h2 className="font-bold text-gray-900 text-base">Order Summary</h2>
      </div>

      {/* ── Line items ── */}
      <div className="flex flex-col gap-3 py-4 border-b border-gray-100">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Item Total</span>
          <span className="text-gray-900 font-medium">
            ₹{orderAmount.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Delivery Fee</span>
          <span className="text-gray-900 font-medium">₹{deliveryFee}</span>
        </div>
        <div className="flex justify-between text-sm font-bold">
          <span className="text-gray-800">Total Amount</span>
          <span className="text-gray-900">
            ₹{totalAmount.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* ── Coupon Applied box (shows only when coupon applied) ── */}
      {appliedCoupon && (
        <div className="my-3 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 ">
          {/* Top row: icon + "Coupon Applied" + Remove */}
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              {/* <svg
                className="w-3.5 h-3.5 text-violet-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg> */}

              <svg
                className="w-3.5 h-3.5 text-violet-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
              <span className="text-xs font-semibold text-violet-600">
                Coupon Applied
              </span>
            </div>
            <button
              onClick={onRemoveCoupon}
              className="text-xs font-semibold text-red-500 hover:underline"
            >
              Remove
            </button>
          </div>
          {/* Coupon code + discount amount */}
          <div className="flex items-center justify-between mb-1">
            <div>
              <p className="text-sm font-bold text-violet-600">
                {appliedCoupon.code}
              </p>
              <p className="text-xs text-violet-500">{couponLabel}</p>
            </div>
            <span className="text-sm font-bold text-emerald-600">
              - ₹{discount.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      )}

      {/* ── Discount row ── */}
      <div className=" rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 ">
        <div className="flex justify-between text-sm py-1.5 border-t border-gray-100 ">
          <span className="text-gray-500">Discount</span>
          <span
            className={
              discount > 0 ? "text-emerald-600 font-semibold" : "text-gray-900"
            }
          >
            {discount > 0 ? `- ₹${discount.toLocaleString("en-IN")}` : "₹0"}
          </span>
        </div>

        {/* ── Final Payable Amount ── */}
        <div className="flex justify-between items-center pb-2 border-b border-gray-100 ">
          <span className="text-sm font-bold text-gray-800">
            Final Payable Amount
          </span>
          <span className="text-xl font-extrabold text-violet-600">
            ₹{finalAmount.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* ── Proceed to Pay ── */}
      <button className="w-full mt-4 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm transition-colors">
        Proceed to Pay
      </button>

      {/* ── Safe & Secure ── */}
      <div className="mt-3 flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
        <svg
          className="w-5 h-5 text-green-500 mt-0.5 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
        <div>
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-wide">
            Safe &amp; Secure
          </p>
          <p className="text-[11px] text-gray-400 leading-snug mt-0.5">
            Your payment details are encrypted and safe with us.
          </p>
        </div>
      </div>
    </div>
  );
}
