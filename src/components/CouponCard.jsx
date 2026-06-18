import React from "react";

const codeBgMap = {
  FLAT: "bg-emerald-50 text-emerald-600",
  PERCENT: "bg-violet-50  text-violet-600",
};

const CouponCard = ({ coupon, appliedCoupon, onApply }) => {
  const isApplied = appliedCoupon?.id === coupon.id;
  const isDisabled = !coupon.isActive;

  const discountLabel =
    coupon.type === "FLAT"
      ? `Flat ₹${coupon.value} OFF`
      : `${coupon.value}% OFF`;

  return (
    <div
      className={`
        card-anim flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl border
        transition-all duration-200
        ${
          isApplied
            ? "border-violet-400 bg-violet-50 shadow-md"
            : "border-gray-200 bg-white hover:border-violet-200 hover:shadow-sm"
        }
        ${isDisabled ? "opacity-55" : ""}
      `}
    >
      {/* ── Coupon Code Badge ── */}
      <div
        className={`
          w-24 sm:w-28 h-14 sm:h-16 shrink-0 rounded-xl
          flex items-center justify-center
          font-bold text-xs sm:text-sm tracking-wide
          ${codeBgMap[coupon.type] || "bg-gray-100 text-gray-600"}
        `}
      >
        {coupon.code}
      </div>

      {/* ── Coupon Details ── */}
      <div className="flex-1 min-w-0">
        {/* Title row */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-gray-800 text-sm">
            {discountLabel}
          </span>
          {coupon.firstOrderOnly && (
            <span className="text-xs bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded-full">
              First Order
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
          {coupon.description}
        </p>

        {/* Active / Inactive badge */}
        <div className="mt-1.5">
          {coupon.isActive ? (
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              Active
            </span>
          ) : (
            <span className="text-xs font-medium text-red-500 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">
              Inactive
            </span>
          )}
        </div>
      </div>

      {/* ── Type + Apply Button ── */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        {/* Type pill */}
        {/* <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeBadgeMap[coupon.type] || "bg-gray-100 text-gray-600 border border-gray-200"}`}
        >
          {coupon.type}
        </span> */}

        {/* Apply / Applied button */}
        <button
          onClick={() => onApply(coupon)}
          disabled={isDisabled}
          className={`
            px-4 py-1.5 rounded-xl text-sm font-semibold border
            transition-all duration-150
            ${
              isApplied
                ? "bg-violet-600 text-white border-violet-600"
                : isDisabled
                  ? "text-gray-400 border-gray-200 bg-gray-50 cursor-not-allowed"
                  : "border-emerald-600 text-emerald-600  hover:bg-violet-600 hover:text-white active:scale-95"
            }
          `}
        >
          {isApplied ? "Applied ✓" : "Apply"}
        </button>
      </div>
    </div>
  );
};

export default CouponCard;
