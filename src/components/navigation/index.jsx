// components/Header/index.jsx
import React, { lazy, Suspense, useContext, useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import PromoBanner from "../PromoBanner";
import logo from "../../assets/images/logo.png";
import useCart from "../../hooks/useCart";
import { useUser } from "../../hooks/userContext";
import useLogout from "../../hooks/useLogout";
import { SearchContext } from "../../context/SearchContext";

// CSR media hook
function useIsMobile(breakpoint = 768) {
  const isClient = typeof window !== "undefined";
  const [isMobile, setIsMobile] = useState(() =>
    isClient ? window.innerWidth < breakpoint : false
  );

  useEffect(() => {
    if (!isClient) return;
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isClient, breakpoint]);

  return isMobile;
}

const HeaderDesktop = lazy(() => import("./HeaderDesktop"));
const HeaderMobile = lazy(() => import("./HeaderMobile"));

const Header = () => {
  const [cart] = useCart();
  const { user } = useUser();
  const { handleLogout } = useLogout();
  const menuRef = useRef(null);
  const isMobile = useIsMobile();

  const {
    searchTerm,
    setSearchTerm,
    handleSearch,
    productSearch,
    searchResults,
  } = useContext(SearchContext);

  // debounce
  useEffect(() => {
    const t = setTimeout(() => {
      if (searchTerm) productSearch(searchTerm);
    }, 300);
    return () => clearTimeout(t);
  }, [searchTerm, productSearch]);

  // ✅ categories: normalize + cache (বারবার লোড কম হবে)
  const {
    data: categories = [],
    isLoading: categoriesLoading,
    isFetching: categoriesFetching,
    error,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const r = await fetch(`${import.meta.env.VITE_APP_SERVER_URL}api/categories`);
      if (!r.ok) throw new Error("Failed to load categories");
      return r.json();
    },
    select: (payload) => {
      // API যদি {data: []} / {categories: []} দেয়—তাও ঠিক থাকবে
      if (Array.isArray(payload)) return payload;
      if (Array.isArray(payload?.data)) return payload.data;
      if (Array.isArray(payload?.categories)) return payload.categories;
      return [];
    },
    staleTime: 1000 * 60 * 10, // ✅ 10 min fresh
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const mobileMenue = [
    { id: "", name: "Home", icon: "https://cdn-icons-png.flaticon.com/128/263/263115.png" },
    { id: "", name: "All Category", icon: "https://cdn-icons-png.flaticon.com/128/5991/5991059.png", innermenue: [] },
    { id: "", name: "Contact", icon: "https://cdn-icons-png.flaticon.com/128/10261/10261328.png" },
  ];

  return (
    <>
      <PromoBanner />

      <div ref={menuRef}>
        <Helmet>
          <title>Farmiaan</title>
        </Helmet>

        {/* ✅ error হলে পুরো header বন্ধ না করে, ছোট message দেখাও */}
        {error ? (
          <div className="px-4 py-2 text-red-600 text-sm">
            Categories load হয়নি (menu fallback চলছে).
          </div>
        ) : null}

        {/* ✅ fallback null না—কিছু একটা দেখাও */}
        <Suspense
          fallback={
            <div className="h-16 flex items-center px-4">
              <div className="animate-pulse h-8 w-40 bg-gray-200 rounded" />
            </div>
          }
        >
          {isMobile ? (
            <HeaderMobile
              logo={logo}
              cart={cart}
              user={user}
              categories={categories}
              categoriesLoading={categoriesLoading || categoriesFetching} // ✅ add this prop
              mobileMenue={mobileMenue}
              handleLogout={handleLogout}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              productSearch={productSearch}
              searchResults={searchResults}
            />
          ) : (
            <HeaderDesktop
              logo={logo}
              cart={cart}
              user={user}
              categories={categories}
              categoriesLoading={categoriesLoading || categoriesFetching} // ✅ add this prop
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              handleSearch={handleSearch}
              productSearch={productSearch}
              searchResults={searchResults}
            />
          )}
        </Suspense>
      </div>
    </>
  );
};

export default Header;
