import React from "react";

const SearchBar = ({
  searchQuery,
  setSearchQuery,
  showActiveOnly,
  setShowActiveOnly,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
      {/* ── Search Input ── */}
      <div className="relative flex-1 w-full">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>

        <input
          type="text"
          placeholder="Search coupon by code..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-200 rounded-xl bg-white
            focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent
            placeholder-gray-400 transition-all"
        />

        {/* Clear button */}
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {/* ── Active Only Toggle ── */}
      <label className="flex items-center gap-2 cursor-pointer select-none shrink-0">
        <div className="relative">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={showActiveOnly}
            onChange={(e) => setShowActiveOnly(e.target.checked)}
          />
          {/* Track */}
          <div className="w-9 h-5 bg-gray-200 peer-checked:bg-violet-500 rounded-full transition-colors duration-200" />
          {/* Thumb */}
          <div
            className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow
            transition-transform duration-200 peer-checked:translate-x-4"
          />
        </div>
        <span className="text-sm text-gray-600 whitespace-nowrap">
          Show active coupons only
        </span>
      </label>
    </div>
  );
};

export default SearchBar;
