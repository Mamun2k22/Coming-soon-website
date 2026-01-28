// src/router/Router.jsx
import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/home/Home";
import ProductDetails from "../pages/home/sections/ProductDetails/ProductDetails";
import Dashboard from "../layout/DashboardLayout/Dashboard";
import Cart from "../components/Cart";
import Product from "../components/Product";
import User from "../components/User";
import DashbrodAdmin from "../components/DashbrodAdmin";
import MyProfile from "../components/MyProfile";
import Order from "../components/Order";
import Review from "../components/Review";
import CategoryProduct from "../components/CategoryProduct";
import Signup from "../Auth/Signup";
import ForgotPassword from "../Auth/ForgotPassword";
import Category from "../components/Category";
import Color from "../components/Color";
import Checkout from "../pages/checkOut/Checkout";
import CheckoutTwo from "../pages/checkOut/CheckoutTwo";
import Otp from "../components/OTP";
import { AdminRoute } from "../hooks/useAdmin";
import { Test } from "../components/Test";
import Buynow from "../components/Buynow";
import ResetPassword from "../Auth/ResetPassword";
import { UserRoute } from "../hooks/userRole";
import { ShareRoute } from "../hooks/useShareRoute";
import AllOrders from "../components/AllOrders";
import HeroUpload from "../components/HeroUpload";
import CreateProduct from "../components/product/CreateProduct";
import Producttwo from "../components/product/Producttwo";

// NEW
import SearchResults from "../pages/search/SearchResults";
import SellerVerificationForm from "../pages/seller/SellerVerificationForm";
import AdminVerificationList from "../pages/admin/AdminVerificationList";
import AdminVerificationApproved from "../pages/admin/AdminVerificationApproved";
import MyInvoices from "../pages/user/MyInvoices";
import AdminInvoices from "../pages/admin/AdminInvoices";
import AdminCoupons from "../components/AdminCoupons";
import AdminShippingSettings from "../pages/admin/AdminShippingSettings";
import AdminCategories from "../pages/admin/AdminCategories";
import AdminSubCategory from "../pages/admin/AdminSubCategory";
import AdminLoginPage from "../pages/admin/AdminLoginPage";
import GuestCart from "../pages/cart/GuestCart";
import MyOrder from "../pages/MyOrder";
import AboutFarmiaan from "../ui/AboutFarmiaan";
import TermsConditions from "../ui/TermsConditions";
import PrivacyPolicy from "../ui/PrivacyPolicy";
import ContactUs from "../ui/ContactUs";
import Reports from "../pages/dashboard/Reports";

const withBase = (p) => {
  const base = import.meta.env.VITE_APP_SERVER_URL || "";
  return `${base.replace(/\/$/, "")}/${String(p).replace(/^\//, "")}`;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> }, // "/" -> Home
      { path: "cart", element: <GuestCart /> },
         // ✅ ADD THESE 4 ROUTES (MainLayout children)
      { path: "about", element: <AboutFarmiaan /> },
      { path: "terms", element: <TermsConditions /> },
      { path: "privacy", element: <PrivacyPolicy /> },
      { path: "contact", element: <ContactUs /> },
      // 🚀 admin login
      { path: "admin/login", element: <AdminLoginPage /> },
      // search results
      { path: "search", element: <SearchResults /> },

      // product details
      {
        path: "product-details/:id",
        element: <ProductDetails />,
        loader: ({ params }) => fetch(withBase(`api/products/${params.id}`)),
      },
      {
        path: "/my-order",
        element: <MyOrder />,
      },

      // category listing
      {
        path: "category/:name",
        element: <CategoryProduct />,
        loader: ({ params }) => fetch(withBase(`api/category/${params.name}`)),
      },

      // auth
      { path: "login", element: <Signup /> },
      { path: "otp-verify", element: <Otp /> },
      { path: "forget-password", element: <ForgotPassword /> },
      { path: "reset-password/:token", element: <ResetPassword /> },

      // misc
      { path: "test", element: <Test /> },
      { path: "checkout", element: <Checkout /> },
      { path: "buy-checkout", element: <Buynow /> },
      { path: "checkout2", element: <CheckoutTwo /> },
      { path: "create", element: <CreateProduct /> },
      { path: "producttwo", element: <Producttwo /> },

      // (optional) backward-compat: old URL -> redirect to dashboard route
      {
        path: "seller/verification",
        element: <Navigate to="/dashboard/verification" replace />,
      },
    ],
  },

  // DASHBOARD (all children are relative — no leading slash)
  {
    path: "dashboard",
    element: <Dashboard />,
    children: [
      // dashboard home: /dashboard
      {
        index: true,
        element: (
          <AdminRoute>
            <DashbrodAdmin />
          </AdminRoute>
        ),
      },

      // ---- ADMIN ONLY ----
      {
        path: "seller",
        element: (
          <AdminRoute>
            <AdminVerificationList />
          </AdminRoute>
        ),
      },
      {
        path: "seller-approved", // 👈 NEW
        element: (
          <AdminRoute>
            <AdminVerificationApproved />
          </AdminRoute>
        ),
      },
      {
        path: "orders",
        element: (
          <AdminRoute>
            <AllOrders />
          </AdminRoute>
        ),
      },
      {
        path: "hero",
        element: (
          <AdminRoute>
            <HeroUpload />
          </AdminRoute>
        ),
      },
      {
        path: "product",
        element: (
          <AdminRoute>
            <Product />
          </AdminRoute>
        ),
      },
      {
        path: "create",
        element: (
          <AdminRoute>
            <CreateProduct />
          </AdminRoute>
        ),
      },
      {
        path: "category",
        element: (
          <AdminRoute>
            <Category />
          </AdminRoute>
        ),
      },
      {
        path: "color",
        element: (
          <AdminRoute>
            <Color />
          </AdminRoute>
        ),
      },
      {
        path: "user",
        element: (
          <AdminRoute>
            <User />
          </AdminRoute>
        ),
      },
      {
        path: "review",
        element: (
          <AdminRoute>
            <Review />
          </AdminRoute>
        ),
      },
      {
        path: "invoices",
        element: (
          <AdminRoute>
            <AdminInvoices />
          </AdminRoute>
        ),
      },
      {
        path: "coupon",
        element: (
          <AdminRoute>
            <AdminCoupons />
          </AdminRoute>
        ),
      },
      {
        path: "shiping",
        element: (
          <AdminRoute>
            <AdminShippingSettings />
          </AdminRoute>
        ),
      },
      {
        path: "categories",
        element: (
          <AdminRoute>
            <AdminCategories />
          </AdminRoute>
        ),
      },
      {
        path: "subcategories",
        element: (
          <AdminRoute>
            <AdminSubCategory />
          </AdminRoute>
        ),
      },
      {
        path: "reports",
        element: (
          <AdminRoute>
            <Reports />
          </AdminRoute>
        ),
      },

      // ---- USER ONLY ----
      {
        path: "cart",
        element: (
          <UserRoute>
            <Cart />
          </UserRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <ShareRoute>
            <MyProfile />
          </ShareRoute>
        ),
      },
      {
        path: "order",
        element: (
          <UserRoute>
            <Order />
          </UserRoute>
        ),
      },

      // ✅ Seller self-verification (now inside dashboard)
      {
        path: "verification",
        element: (
          <UserRoute>
            <SellerVerificationForm />
          </UserRoute>
        ),
      },
      // USER
      {
        path: "my-invoices",
        element: (
          <UserRoute>
            <MyInvoices />
          </UserRoute>
        ),
      },
    ],
  },
]);
