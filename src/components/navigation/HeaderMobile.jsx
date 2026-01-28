import { Link, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiMenu,
  FiX,
  FiUser,
  FiChevronDown,
  FiShoppingCart,
  FiChevronLeft,
} from "react-icons/fi";
import React, { useEffect, useState, useRef, useMemo } from "react";
import useGuestCart from "../../hooks/useGuestCart";

function HeaderMobile({
  logo,
  cart,
  user,
  categories,
  mobileMenue,
  handleLogout,
  searchTerm,
  setSearchTerm,
  productSearch,
  searchResults,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeInnermenue, setActiveInnermenue] = useState(null);

  // local state for search UX
  const [openResults, setOpenResults] = useState(false);
  const [typing, setTyping] = useState(false);
  const debRef = useRef(null);
  const nav = useNavigate();

  const baseBtn =
    "inline-flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500";
  const iconBtn = `${baseBtn} w-10 h-10 bg-white/90 border border-gray-200 active:scale-[.98]`;

  // ✅ Desktop এর মতো guest cart qty
  const { totalQuantity: guestQty } = useGuestCart();

  // ✅ Desktop এর মতো server cart qty sum
  const serverQty = useMemo(() => {
    if (!Array.isArray(cart)) return 0;
    return cart.reduce((sum, item) => sum + (item?.quantity || 1), 0);
  }, [cart]);

  // ✅ Desktop এর মতো final badge count
  const cartCount = user ? serverQty : guestQty;

  // ✅ Desktop এর মতো cart route
  const cartHref = user ? "/dashboard/cart" : "/cart";

  // ✅ Desktop এর মতো last order helper (guest)
  const getLastOrderId = () => localStorage.getItem("last_order_id") || "";

  // Lock body scroll while search overlay open
  useEffect(() => {
    if (!isSearchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isSearchOpen]);

  // Debounced search while typing
  const onType = (val) => {
    setSearchTerm(val);
    setTyping(true);
    if (debRef.current) clearTimeout(debRef.current);
    debRef.current = setTimeout(() => {
      const q = val.trim();
      if (q) {
        productSearch(q);
        setOpenResults(true);
      } else {
        setOpenResults(false);
      }
      setTyping(false);
    }, 250);
  };

  const onCloseSearch = () => {
    setIsSearchOpen(false);
    setOpenResults(false);
    setTyping(false);
  };

  const goToProduct = (id) => {
    onCloseSearch();
    setSearchTerm("");
    nav(`/product-details/${id}`);
  };

  const onSubmitSearch = (e) => {
    e?.preventDefault?.();
    const q = searchTerm.trim();
    if (!q) return;
    onCloseSearch();
    nav(`/search?q=${encodeURIComponent(q)}`);
  };

  // Esc to close
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onCloseSearch();
    };
    if (isSearchOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen]);

  // ✅ profile icon click → My Order (Desktop logic)
  const onAccountClick = () => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);

    if (user) {
      nav("/dashboard/order");
      return;
    }

    const lastOrderId = getLastOrderId();
    if (lastOrderId) {
      nav(`/my-order?orderId=${lastOrderId}`);
    } else {
      nav("/my-order");
    }
  };

  return (
    <div className="md:hidden block">
      {/* ✅ Mobile header */}
      <div className="bg-[#fbfbfb] border-b overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center gap-2 w-full py-3 min-w-0">
            <Link to="/" aria-label="Go to home" className="shrink-0">
              <img
                src={logo}
                alt="M.M Trading"
                className="h-10 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Open search"
                className={iconBtn}
              >
                <FiSearch className="text-gray-700 text-xl" />
              </button>

              {/* ✅ Cart badge Desktop এর মতো */}
              <Link
                to={cartHref}
                aria-label="Cart"
                className={`${iconBtn} relative`}
              >
                <FiShoppingCart className="text-gray-700 text-xl" />
                <span className="absolute -right-1 -top-1 h-4 min-w-4 px-1 rounded-full bg-orange-500 text-[10px] text-white flex items-center justify-center">
                  {cartCount}
                </span>
              </Link>

              {/* ✅ Profile click → My Order */}
              <button
                type="button"
                onClick={onAccountClick}
                aria-label="My Orders"
                className={`${iconBtn} overflow-hidden`}
              >
                {user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <FiUser className="text-gray-700 text-xl" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsMenuOpen((p) => !p)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                className={iconBtn}
              >
                {isMenuOpen ? (
                  <FiX className="text-gray-700 text-xl" />
                ) : (
                  <FiMenu className="text-gray-700 text-xl" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Drawer menu */}
      {isMenuOpen && (
        <div className="mobile-menue w-full p-3 bg-slate-100 border-t border-slate-200 z-[60]">
          <ul className="flex flex-col gap-2 font-roboto">
            {mobileMenue.map((item, index) => {
              const isAllCat = item.name === "All Category";
              const isOpen = activeInnermenue === index;

              return (
                <li key={index}>
                  <button
                    type="button"
                    onClick={() =>
                      isAllCat
                        ? setActiveInnermenue((p) => (p === index ? null : index))
                        : undefined
                    }
                    className="group w-full flex items-center justify-between gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm font-semibold text-slate-900 hover:bg-indigo-50 hover:text-indigo-700 active:border-indigo-200"
                  >
                    <span className="flex items-center gap-2">
                      {item.icon ? (
                        <img className="h-5 w-5" src={item.icon} alt="" />
                      ) : (
                        <span className="h-5 w-5 rounded bg-slate-200" />
                      )}
                      <span className="text-base">{item.name}</span>
                    </span>

                    {isAllCat && (
                      <FiChevronDown
                        className={`text-lg transition-transform ${
                          isOpen ? "rotate-180 text-indigo-700" : "text-slate-500"
                        }`}
                      />
                    )}
                  </button>

                  {isAllCat && isOpen && (
                    <div className="mobile-nav-inner-menue mt-3 pl-1">
                      <ul className="grid grid-cols-2 gap-3">
                        {categories.map((category) => (
                          <li
                            key={category._id || category.name}
                            className="rounded-md hover:bg-indigo-50 transition"
                          >
                            <Link
                              to={`/category/${category.name}`}
                              onClick={() => setIsMenuOpen(false)}
                              className="flex items-center gap-2 px-2 py-2"
                            >
                              <img
                                className="h-4 w-4 object-contain"
                                src={category.image}
                                alt=""
                              />
                              <span className="text-sm text-gray-700 font-medium">
                                {category.name}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Search overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-white">
          {/* Top row: back + input */}
          <form onSubmit={onSubmitSearch} className="flex items-center gap-3 p-3">
            <button
              aria-label="Close search"
              type="button"
              onClick={onCloseSearch}
              className={`${baseBtn} w-10 h-10`}
            >
              <FiChevronLeft className="text-2xl" />
            </button>

            <div className="flex items-center gap-2 w-full border border-gray-300 rounded-lg px-3 py-2">
              <input
                type="text"
                autoFocus
                placeholder="Search for items…"
                className="flex-1 text-[15px] text-gray-800 outline-none"
                value={searchTerm}
                onChange={(e) => onType(e.target.value)}
              />
              <button type="submit" aria-label="Search" className="p-1">
                <FiSearch className="text-gray-500 text-xl" />
              </button>
            </div>
          </form>

          {/* Results list */}
          <div className="px-3 pb-4">
            {typing && (
              <div className="px-1 py-2 text-sm text-gray-500">Searching…</div>
            )}

            {!typing && openResults && (
              <MobileSearchResults
                results={searchResults}
                searchTerm={searchTerm}
                onSelect={goToProduct}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileSearchResults({ results = [], searchTerm, onSelect }) {
  const items = Array.isArray(results) ? results.slice(0, 20) : [];

  if (!searchTerm?.trim()) return null;

  if (!items.length) {
    return <div className="px-1 py-2 text-sm text-gray-500">No results</div>;
  }

  return (
    <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200 overflow-hidden">
      {items.map((p) => (
        <li
          key={p._id}
          className="flex items-center gap-3 px-3 py-2 active:bg-gray-100"
          onClick={() => onSelect(p._id)}
          role="button"
        >
          <img
            src={
              Array.isArray(p.productImage)
                ? p.productImage[0] || "/placeholder.png"
                : p.productImage || "/placeholder.png"
            }
            alt={p.productName}
            className="w-12 h-12 rounded object-cover border"
            loading="lazy"
          />
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-gray-800 truncate">
              {p.productName}
            </p>
            {p.price != null && (
              <p className="text-xs text-gray-500 truncate">৳ {p.price}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default React.memo(HeaderMobile);
