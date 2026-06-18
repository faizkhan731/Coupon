import React from "react";
import SearchBar from "./components/SearchBar";
import CouponList from "./components/CouponList";
import OrderSummary from "./components/OrderSummary";
import ErrorToast from "./components/ErrorToast";
import useCoupons from "./hooks/useCoupons";
import { TicketPercent } from "lucide-react";

/**
 * App — Root component.
 * Delegates all state & logic to useCoupons hook.
 * Responsible only for layout and wiring components together.
 */
const App = () => {
  const {
    searchQuery,
    setSearchQuery,
    showActiveOnly,
    setShowActiveOnly,
    filteredCoupons,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    errorMessage,
    setErrorMessage,
    ORDER_AMOUNT,
    DELIVERY_FEE,
    totalAmount,
    discount,
    finalAmount,
  } = useCoupons();

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* ── Top Navigation Bar ── */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          {/* Logo mark
          <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center shadow-sm">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
              />
            </svg>
          </div> */}
          <div className="w-10 h-10 rounded-xl  flex items-center justify-center">
            <TicketPercent className="w-8 h-8 text-violet-600 fill-violet-100 " />
          </div>
          {/* Title */}
          <div>
            <h1 className="font-bold text-gray-900 text-lg leading-tight">
              Apply Coupon
            </h1>
            <p className="text-xs text-gray-400">
              Choose a coupon and save on your order
            </p>
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {/*
          Layout:
            Mobile  → stacked (flex-col)
            Desktop → side-by-side (lg:flex-row)
        */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Panel — Coupon Search + List */}
          <section className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 space-y-4">
              <SearchBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                showActiveOnly={showActiveOnly}
                setShowActiveOnly={setShowActiveOnly}
              />

              <CouponList
                coupons={filteredCoupons}
                appliedCoupon={appliedCoupon}
                onApply={applyCoupon}
                searchQuery={searchQuery}
              />
            </div>
          </section>

          {/* Right Panel — Order Summary */}
          <aside className="w-full lg:w-80 shrink-0">
            <OrderSummary
              orderAmount={ORDER_AMOUNT}
              deliveryFee={DELIVERY_FEE}
              totalAmount={totalAmount}
              discount={discount}
              finalAmount={finalAmount}
              appliedCoupon={appliedCoupon}
              onRemoveCoupon={removeCoupon}
            />
          </aside>
        </div>
      </main>

      {/* ── Error Toast (validation feedback) ── */}
      <ErrorToast message={errorMessage} onClose={() => setErrorMessage("")} />
    </div>
  );
};

export default App;
