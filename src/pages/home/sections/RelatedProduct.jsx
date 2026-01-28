import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import React from "react";

const RelatedProduct = ({ categoryName, excludeId }) => {
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["relatedProducts", categoryName, excludeId],
    queryFn: async () => {
      const url = excludeId
        ? `${import.meta.env.VITE_APP_SERVER_URL}api/products/related/${categoryName}?excludeId=${excludeId}`
        : `${import.meta.env.VITE_APP_SERVER_URL}api/products/related/${categoryName}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    },
  });

  if (isLoading) return <div className="py-6 text-center text-sm text-gray-500">Loading…</div>;
  if (error)
    return (
      <div className="py-6 text-center text-sm text-red-500">
        Error loading related products: {error.message}
      </div>
    );

  const relatedProducts = Array.isArray(products) ? products.slice(0, 5) : [];

  if (!relatedProducts.length) return null;

  return (
    <section className="mt-10">
      {/* Title */}
      <div className="flex items-center justify-between px-3 sm:px-0">
        <h2 className="text-xl sm:text-2xl font-bold text-[#253D4E]">
          Related Products
        </h2>

        <div className="hidden sm:block h-[1px] flex-1 bg-gray-200 ml-4" />
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 px-3 sm:px-0">
        {relatedProducts.map((product) => (
          <div
            key={product._id}
            className="group bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:border-purple-300 transition"
          >
            {/* Hot badge */}
            <div className="relative">
              <span className="absolute left-2 top-2 z-10 text-[11px] font-semibold text-white px-2.5 py-1 rounded-full bg-gradient-to-r from-blue-500 to-blue-700">
                Hot
              </span>

              {/* Image */}
              <Link to={`/product-details/${product._id}`} className="block">
                <div className="aspect-[4/5] bg-gray-50 overflow-hidden">
                  <img
                    src={product.productImage}
                    alt={product.productName}
                    className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </Link>
            </div>

            {/* Content */}
            <div className="p-3">
              <p className="text-[11px] text-gray-500 truncate">
                {product.brand || "\u00A0"}
              </p>

              <Link to={`/product-details/${product._id}`}>
                <h3 className="mt-1 text-[13px] sm:text-[14px] font-medium text-gray-800 leading-snug line-clamp-2 min-h-[38px]">
                  {product.productName || "\u00A0"}
                </h3>
              </Link>

              <p className="mt-1 text-[12px] text-gray-500">
                By{" "}
                <span className="font-semibold text-purple-600">
                  Farmiaan
                </span>
              </p>

              {/* Price + button */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="text-[14px] sm:text-[15px] font-bold text-gray-900">
                  ৳ {product.price}
                </div>

                {/* Button (same functionality as before: goes to product details) */}
                <Link to={`/product-details/${product._id}`}>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-white bg-gradient-to-r from-[#D425FE] to-[#7E15FC] hover:opacity-95 active:scale-[.98] transition"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 3h18l-1.5 9H4.5L3 3zm6 13a2 2 0 114 0 2 2 0 01-4 0zm10 2a2 2 0 110-4 2 2 0 010 4z"
                      />
                    </svg>
                    Add
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RelatedProduct;
