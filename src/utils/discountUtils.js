/** *
 * @param {Object|null} coupon - The coupon object
 * @param {number} orderAmount - The original order amount (before delivery fee)
 * @returns {number} - Discount amount in rupees
 */
export const calculateDiscount = (coupon, orderAmount) => {
  if (!coupon) return 0;

  if (coupon.type === "FLAT") {
    return coupon.value;
  }

  if (coupon.type === "PERCENT") {
    return Math.round((coupon.value / 100) * orderAmount);
  }

  return 0;
};

/**
 * Formats a number into Indian Rupee string.
 *
 * @param {number} amount
 * @returns {string} e.g. ₹1,200
 */
export const formatRupee = (amount) => {
  return `₹${amount.toLocaleString("en-IN")}`;
};
