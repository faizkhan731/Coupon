import { useState, useMemo, useCallback } from "react";
import coupons from "../data/coupons";
import { calculateDiscount } from "../utils/discountUtils";

const ORDER_AMOUNT = 1200;
const DELIVERY_FEE = 40;
const IS_FIRST_ORDER = true; 

const useCoupons = () => {
  const [searchQuery, setSearchQuery]     = useState("");
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [errorMessage, setErrorMessage]   = useState("");

  // Derived: filter coupons based on search + active toggle
  const filteredCoupons = useMemo(() => {
    return coupons.filter((coupon) => {
      const matchesSearch = coupon.code
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesActive = showActiveOnly ? coupon.isActive : true;
      return matchesSearch && matchesActive;
    });
  }, [searchQuery, showActiveOnly]);

  // Derived: discount and final amount
  const discount    = useMemo(() => calculateDiscount(appliedCoupon, ORDER_AMOUNT), [appliedCoupon]);
  const totalAmount = ORDER_AMOUNT + DELIVERY_FEE;
  const finalAmount = totalAmount - discount;

  // Apply a coupon with validation
  const applyCoupon = useCallback((coupon) => {
    if (!coupon.isActive) return;

    // WELCOME50 / first-order-only check
    if (coupon.firstOrderOnly && !IS_FIRST_ORDER) {
      setErrorMessage(`${coupon.code} is valid only for first-time users.`);
      return;
    }

    setErrorMessage("");
    setAppliedCoupon(coupon);
  }, []);

  // Remove applied coupon
  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    setErrorMessage("");
  }, []);

  return {
    // Search & filter state
    searchQuery,
    setSearchQuery,
    showActiveOnly,
    setShowActiveOnly,
    // Coupon list
    filteredCoupons,
    // Applied coupon state
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    // Validation feedback
    errorMessage,
    setErrorMessage,
    // Order values
    ORDER_AMOUNT,
    DELIVERY_FEE,
    totalAmount,
    discount,
    finalAmount,
  };
};

export default useCoupons;
