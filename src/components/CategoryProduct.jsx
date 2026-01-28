import React, { useState } from "react";
import { HiOutlineShoppingCart, HiOutlineHeart, HiHeart } from "react-icons/hi";
import { Link, useLoaderData } from "react-router-dom";

const CategoryProduct = () => {
  const productsItems = useLoaderData();
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (productId, e) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
        {Array.isArray(productsItems) && productsItems.length > 0 ? (
          productsItems.map((product, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Product Card */}
              <div className="relative bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-100">
                {/* Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 rounded-full shadow">
                    On sale
                  </span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={(e) => toggleWishlist(product._id, e)}
                  className="absolute top-3 right-3 z-10 bg-white/80 backdrop-blur-sm rounded-full p-1.5 sm:p-2 hover:bg-white transition-colors shadow"
                >
                  {wishlist.includes(product._id) ? (
                    <HiHeart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                  ) : (
                    <HiOutlineHeart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                  )}
                </button>

                {/* Product Image Container */}
                <Link to={`/product-details/${product._id}`}>
                  <div className="relative overflow-hidden aspect-square">
                    <img
                      src={product?.productImage}
                      alt={product?.productName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-3 sm:p-4">
                    {/* Brand */}
                    {product?.brand && (
                      <div className="text-xs text-blue-600 font-medium mb-1 truncate">
                        {product.brand}
                      </div>
                    )}

                    {/* Product Name */}
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-3 line-clamp-2 min-h-[3rem]">
                      {product?.productName}
                    </h3>

                    {/* Price & Add to Cart */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
            <div className="flex items-center">
  <span className="text-[18px] md:text-[24px] font-bold text-gray-900">৳</span>
  <span className="text-lg sm:text-xl font-bold text-gray-900 ml-0.5">
    {product?.price}
  </span>
</div>

                        {/* <span className="text-sm text-gray-400 line-through hidden sm:block">
                          ৳32.8
                        </span> */}
                      </div>

                      {/* Add to Cart Button - Links to product details */}
                      <Link to={`/product-details/${product._id}`}>
                        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-full hover:shadow-lg transition-shadow">
                          <HiOutlineShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </Link>
                    </div>

                    {/* Old Price (Mobile) */}
                    {/* <div className="sm:hidden text-xs text-gray-400 line-through mt-1">
                      পূর্বের মূল্য: ৳32.8
                    </div> */}
                  </div>
                </Link>
              </div>

              {/* Mobile Add to Cart Button */}
              <Link
                to={`/product-details/${product._id}`}
                className="block sm:hidden mt-2"
              >
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium py-2.5 rounded-lg hover:shadow transition-shadow flex items-center justify-center gap-2">
                  <HiOutlineShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
              </Link>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="text-gray-500 text-lg">No products found</div>
            <p className="text-gray-400 mt-2">Please try another category</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryProduct;