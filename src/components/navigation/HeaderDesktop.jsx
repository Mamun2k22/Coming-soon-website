// components/Header/HeaderDesktop.jsx
import React, { useEffect, useRef, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiMenu,
  FiChevronDown,
  FiShoppingCart,
  FiUser,
  FiPackage,
} from "react-icons/fi";
import useGuestCart from "../../hooks/useGuestCart";

const HeaderDesktop = ({
  logo,
  searchTerm,
  setSearchTerm,
  productSearch,
  searchResults = [],
  cart,
  user,
  categories = [],
}) => {
  const navigate = useNavigate();
  const boxRef = useRef(null);
  const profileRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { totalQuantity: guestQty } = useGuestCart();

  const serverQty = useMemo(() => {
    if (!Array.isArray(cart)) return 0;
    return cart.reduce((sum, item) => sum + (item?.quantity || 1), 0);
  }, [cart]);

  const cartCount = user ? serverQty : guestQty;

  const getLastOrderId = () => localStorage.getItem("last_order_id") || "";

  const guestId = useMemo(() => {
    return localStorage.getItem("guest_id") || "";
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      const q = searchTerm?.trim();
      if (q) {
        productSearch(q);
        setOpen(true);
      } else {
        setOpen(false);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [searchTerm, productSearch]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!boxRef.current?.contains(e.target)) setOpen(false);
      if (!profileRef.current?.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;
    setOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const goToMyOrders = () => {
    setProfileOpen(false);

    if (user) {
      navigate("/dashboard/order");
      return;
    }

    const lastOrderId = getLastOrderId();
    if (lastOrderId) {
      navigate(`/my-order?orderId=${lastOrderId}`);
    } else {
      navigate("/my-order");
    }
  };

  return (
    <>
      <nav className="hidden md:block bg-gradient-to-r from-[#12b74f] via-[#EEF8F3] to-[#EEF8F3]">
        <div className="w-full flex items-center justify-around gap-4 py-2">
          {/* Left */}
          <div className="flex items-center gap-4 flex-wrap">
            <Link to="/">
              <img src={logo} alt="Farmiaan" className="lg:h-16 h-10 w-auto" />
            </Link>

            {/* Categories dropdown */}
            <div className="relative group">
              <button
                className="bg-gradient-to-r from-[#057725] to-[#059C31] focus:outline-none text-white py-[8px] px-4 rounded-sm hover:opacity-95 inline-flex items-center gap-2"
                type="button"
              >
                <FiMenu className="text-lg" />
                <span className="font-roboto">All Categories</span>
                <FiChevronDown className="text-sm" />
              </button>

              <div className="absolute left-0 z-50 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <div className="flex justify-center py-3 w-96">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    {categories.map((category) => (
                      <Link
                        to={`/category/${category.name}`}
                        key={category._id || category.name}
                        className="flex gap-2 px-3 py-2 bg-white rounded-lg shadow border hover:bg-gray-50"
                      >
                        <img
                          className="h-4 w-4 object-contain"
                          src={category.image}
                          alt=""
                        />
                        <h3 className="text-gray-700 text-sm font-medium">
                          {category.name}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Links (✅ route connected) */}
            <div className="flex items-center gap-4 font-poppins text-sm font-medium">
              <Link to="/" className="text-gray-700 hover:text-blue-500">
                Home
              </Link>

              {/* ✅ changed from #about */}
              <Link to="/about" className="text-gray-700 hover:text-blue-500">
                About
              </Link>

              {/* ✅ new */}
              <Link to="/terms" className="text-gray-700 hover:text-blue-500">
                Terms
              </Link>

              {/* ✅ new */}
              <Link to="/privacy" className="text-gray-700 hover:text-blue-500">
                Privacy
              </Link>

              {/* ✅ changed from #contact */}
              <Link to="/contact" className="text-gray-700 hover:text-blue-500">
                Contact
              </Link>
            </div>
          </div>

          {/* Center: Search */}
          <div
            ref={boxRef}
            className="relative flex flex-1 max-w-[500px] rounded-full overflow-visible"
          >
            <form onSubmit={onSubmit} className="flex items-center w-full">
              <input
                type="text"
                className="text-gray-700 py-2 px-4 flex-grow focus:outline-none focus:bg-white border-2 focus:border-orange-500 rounded-l-full font-normal text-sm"
                placeholder="Search for items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => searchTerm && setOpen(true)}
                aria-label="Search"
              />
              <button
                type="submit"
                className="flex items-center justify-center bg-gradient-to-r from-orange-400 to-[#EC4237] text-white px-4 py-2.5 rounded-r-full"
                aria-label="Search"
              >
                <FiSearch className="h-5 w-5" />
              </button>
            </form>

            {/* Suggestions */}
            {open && (
              <div className="absolute top-full left-0 mt-2 w-full bg-white shadow-lg rounded-lg z-50 max-h-[300px] overflow-y-auto border border-gray-200">
                {searchResults.length === 0 ? (
                  <div className="px-3 py-2 text-sm text-gray-500">
                    No results
                  </div>
                ) : (
                  searchResults.map((product) => (
                    <Link
                      key={product._id}
                      to={`/product-details/${product._id}`}
                      onClick={() => {
                        setSearchTerm("");
                        setOpen(false);
                      }}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 transition border-b last:border-b-0"
                    >
                      <img
                        loading="lazy"
                        src={product.productImage?.[0] || "/placeholder.png"}
                        alt={product.productName}
                        className="w-12 h-12 rounded object-cover border border-gray-300"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-gray-800 truncate">
                          {product.productName}
                        </p>
                        {product.price != null && (
                          <p className="text-xs text-gray-500 truncate">
                            ৳ {product.price}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link to={user ? "/dashboard/cart" : "/cart"} aria-label="Cart">
              <div className="relative w-10 h-10 rounded-md bg-[#dedede] shadow flex items-center justify-center hover:scale-105 transition">
                <FiShoppingCart className="text-xl text-black" />
                <span className="absolute -top-1 -right-1 text-[10px] w-[19px] h-[19px] rounded-full bg-orange-500 text-white flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              </div>
            </Link>

            {/* Profile dropdown */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((s) => !s)}
                className="flex items-center gap-2 px-3 py-2 rounded-md border bg-white shadow-sm hover:bg-gray-50"
              >
                <FiUser className="text-lg text-gray-700" />
                <span className="text-sm font-semibold text-gray-800">
                  {user?.name ? user.name.split(" ")[0] : "Account"}
                </span>
                <FiChevronDown className="text-sm text-gray-500" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border rounded-xl shadow-lg overflow-hidden z-[999]">
                  <div className="px-4 py-3 border-b">
                    <p className="text-xs text-gray-500">Signed as</p>
                    <p className="text-sm font-bold text-gray-800 truncate">
                      {user?.email ||
                        (guestId
                          ? `Guest (${guestId.slice(0, 6)}...)`
                          : "Guest")}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={goToMyOrders}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50"
                  >
                    <FiPackage className="text-gray-700" />
                    <span className="font-medium text-gray-800">My Orders</span>
                  </button>

                  {user ? (
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/dashboard/profile");
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50"
                    >
                      <FiUser className="text-gray-700" />
                      <span className="font-medium text-gray-800">Profile</span>
                    </button>
                  ) : (
                    <div className="px-4 py-2 text-xs text-gray-500 border-t">
                      Guest users can view last order from this device.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default HeaderDesktop;







        {/* {user ? (
              <Link to="/dashboard/profile" aria-label="Dashboard">
                <div className="relative inline-block">
                  <img
                    src={
                      user?.profileImage ||
                      "https://preline.co/assets/img/160x160/img1.jpg"
                    }
                    alt="User profile"
                    className="w-9 h-9 rounded-full border-2 border-blue-600 p-0.5"
                  />
                  <span className="h-3 w-3 rounded-full border border-white bg-green-500 block absolute top-1 right-0" />
                </div>
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-gray-100 text-[14px] font-normal py-[6px] px-[16px] bg-gradient-to-r from-[#F98A3B] to-orange-600 outline-none rounded-[3px] font-roboto"
              >
                Login
              </Link>
            )} */}