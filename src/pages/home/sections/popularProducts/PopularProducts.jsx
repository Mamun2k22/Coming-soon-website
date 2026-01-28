import React, { useState } from "react";
import { HiOutlineShoppingCart } from "react-icons/hi";
import "./PopularProduct.css";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import useCart from "../../../../hooks/useCart";
import Swal from "sweetalert2";
import useLoading from "../../../../hooks/useLoading";
import ProductLoader from "../../../../Spinner/ProductLoader";
import { Link, useNavigate } from "react-router-dom"; 

// ✅ Only number formatting (৳ will be styled separately)
const formatMoney = (n) => Number(n || 0).toLocaleString();

// ✅ Guest ID generator (no login required)
const getGuestId = () => {
  let id = localStorage.getItem("guestId");
  if (!id) {
    // crypto.randomUUID modern browser supported
    id = (crypto?.randomUUID?.() || `guest_${Date.now()}_${Math.random()}`)
      .toString()
      .replace(/\./g, "");
    localStorage.setItem("guestId", id);
  }
  return id;
};

const PopularProduct = () => {
  const [visibleProducts, setVisibleProducts] = useState(20);
  const { isLoading, showLoader, hideLoader } = useLoading();
  const showMoreProducts = () => setVisibleProducts((prev) => prev + 10);

   const navigate = useNavigate();
const handleGoDetails = (id) => {
  navigate(`/product-details/${id}`);
};

  const [, refetch] = useCart();

  const {
    data: products = [],
    isLoading: queryLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      showLoader();
      try {
        const response = await fetch(
          `${import.meta.env.VITE_APP_SERVER_URL}api/products/public?limit=60`,
          { credentials: "include" }
        );
        if (!response.ok) throw new Error("Network response was not ok");
        return await response.json();
      } finally {
        hideLoader();
      }
    },
  });

  const { mutate: addToCart } = useMutation({
    mutationFn: async ({ productId, quantity }) => {
      // ✅ no-login cart: use guestId always (or you can use userId if available)
      const guestId = getGuestId();

      const response = await axios.post(
        `${import.meta.env.VITE_APP_SERVER_URL}api/cart`,
        {
          productId,
          quantity,
          customerId: guestId, // 🔁 If backend expects `userId`, change this to userId: guestId
        }
      );

      return response.data;
    },
    onSuccess: () => {
      refetch();
      Swal.fire({
        icon: "success",
        title: "Added to Cart",
        text: "Product has been added to your cart!",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 2000,
      });
    },
    onError: (err) => {
      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Could not add to cart.",
      });
    },
  });

  // ✅ No login required
  const handleAddToCart = (productId) => {
    addToCart({ productId, quantity: 1 });
  };

  if (isLoading || queryLoading) return <ProductLoader />;

  if (error)
    return (
      <div className="text-center py-10 text-red-500">
        Error loading products: {error.message}
      </div>
    );

  return (
    <>
      {/* Banner Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#05912c] to-orange-500 py-10 sm:py-14">
        <div className="absolute inset-0 bg-black/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-3 tracking-tight">
            আমাদের সেরা পণ্যসমূহ
          </h1>
          <p className="text-white/90 text-sm sm:text-lg font-medium">
            সেরা মান ও সাশ্রয়ী মূল্যে কেনাকাটা করুন
          </p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-2 md:px-4 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {products.slice(0, visibleProducts).map((product) => {
            const price = Number(product?.price || 0);
            const regularPrice = Number(product?.regularPrice || 0);
            const discount =
              regularPrice > price
                ? Math.round(((regularPrice - price) / regularPrice) * 100)
                : 0;

            return (
              <div
                key={product._id}
                className="group relative bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                {/* Discount Badge */}
                {/* {discount > 0 && (
                  <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md">
                    -{discount}%
                  </div>
                )} */}

                {/* Product Image */}
                <Link
                  to={`/product-details/${product._id}`}
                  className="relative overflow-hidden aspect-square rounded-t-xl bg-gray-50"
                >
                  <img
                    src={product.productImage}
                    alt={product.productName}
                    className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </Link>

                {/* Product Info */}
                <div className="p-3 flex flex-col flex-grow">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                    {product.brand || "Authentic"}
                  </span>

                  <Link to={`/product-details/${product._id}`}>
                    <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 mt-1 hover:text-green-600 transition-colors h-10">
                      {product.productName}
                    </h2>
                  </Link>

                  {/* ✅ Premium Price UI + Bigger ৳ */}
                  <div className="mt-4 mb-3">
                    {regularPrice > price ? (
                      // <div className="flex items-center justify-between">
                      //   <span className="text-xs text-gray-400 line-through">
                      //     ৳ {formatMoney(regularPrice)}
                      //   </span>

                      //   <span className="text-[11px] font-bold bg-red-50 text-red-600 px-2 py-[2px] rounded-full">
                      //     Save {discount}%
                      //   </span>
                      // </div>
                      <>
                      </>
                    ) : (
                      <span className="text-xs text-gray-400">Best Price</span>
                    )}

                    <div className="flex items-end gap-1 mt-1">
                      <span className="text-[22px] leading-none font-extrabold text-[#e11d48]">
                        ৳
                      </span>
                      <span className="text-[20px] leading-none font-extrabold text-gray-900">
                        {formatMoney(price)}
                      </span>
                    </div>

                    {regularPrice > price && (
                      <span className="text-[11px] text-gray-500 mt-1 block">
                        Limited-time deal
                      </span>
                    )}
                  </div>

                  {/* Add to Cart Button */}
<button
  onClick={() => handleGoDetails(product._id)}
  className="w-full mt-auto flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-orange-500 transition-all duration-300 active:scale-95"
>
  <HiOutlineShoppingCart className="hidden sm:inline-block text-md" />
  <span>কার্টে যোগ করুন</span>
</button>


                </div>
              </div>
            );
          })}
        </div>

        {/* Show More */}
        {visibleProducts < products.length && (
          <div className="mt-12 text-center">
            <button
              onClick={showMoreProducts}
              className="px-10 py-3 bg-white border-2 border-green-600 text-green-700 font-bold rounded-full hover:bg-green-600 hover:text-white transition-all duration-300 shadow-md"
            >
              আরও দেখুন
            </button>
          </div>
        )}
      </section>
    </>
  );
};

export default PopularProduct;
