import React from "react";
import CouponCard from "./CouponCard";
const CouponList = ({ coupons, appliedCoupon, onApply, searchQuery }) => {
  if (coupons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 text-gray-400">
        <svg
          className="w-12 h-12 mb-3 text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"
          />
        </svg>
        <p className="text-sm font-medium">No coupons found</p>
        {searchQuery && (
          <p className="text-xs mt-1 text-gray-400">
            No results for "<span className="font-semibold">{searchQuery}</span>
            "
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* ── Count Header ── */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-gray-700">
          Available Coupons
        </span>
        <span className="text-xs font-bold bg-violet-100 text-violet-700 rounded-full w-5 h-5 flex items-center justify-center">
          {coupons.length}
        </span>
      </div>

      {/* ── Cards ── */}
      <div className="space-y-2.5">
        {coupons.map((coupon) => (
          <CouponCard
            key={coupon.id}
            coupon={coupon}
            appliedCoupon={appliedCoupon}
            onApply={onApply}
          />
        ))}
      </div>

      {/* ── Footer Note ── */}
      <div className="flex items-center gap-1.5 text-gray-400 text-xs pt-1">
        <svg
          className="w-3.5 h-3.5 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Only one coupon can be applied per order
      </div>
    </div>
  );
};

export default CouponList;
