import React, { useMemo, useState } from "react";
import { FaAddressCard, FaUser } from "react-icons/fa";
import cash from "../../../src/assets/images/cash.png";
import useCart from "../../hooks/useCart";
import useCartActions from "../../context/useCartActions";
import { useUser } from "../../hooks/userContext";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import districts from "../../data/districts"; // ✅ লিস্ট এখানে থাকবে

const Checkout = () => {
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedOption, setSelectedOption] = useState("inside");
  const [fullAddress, setFullAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // === Coupon states ===
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);   // product/order discount amount
  const [shippingDiscount, setShippingDiscount] = useState(0); // shipping off amount

  const navigate = useNavigate();
  const [cart] = useCart();
  const { user } = useUser();
  const { quantities, handleIncrease, handleDecrease, handleDelete, subTotal } =
    useCartActions(cart);

  // shipping config
  const prices = useMemo(() => ({ inside: 60, outside: 120 }), []);
  const shippingBase = useMemo(
    () => (selectedOption === "inside" ? prices.inside : prices.outside),
    [selectedOption, prices]
  );

  // shipping after coupon (never negative)
  const shippingAfterCoupon = Math.max(0, shippingBase - shippingDiscount);

  // final total after all discounts
  const totalPrice = useMemo(
    () => Math.max(0, subTotal + shippingAfterCoupon - couponDiscount),
    [subTotal, shippingAfterCoupon, couponDiscount]
  );

  const setShipOption = (opt) => setSelectedOption(opt);

  // === Apply coupon ===
  const applyCoupon = async () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) return toast.info("Enter a coupon code", { position: "top-center" });

    try {
      setCouponLoading(true);

      // Try backend first
      const res = await fetch(`${import.meta.env.VITE_APP_SERVER_URL}api/coupons/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          subtotal: subTotal,
          shipping: shippingBase,
          items: cart.map((it) => ({
            productId: it.productId._id,
            qty: quantities[it._id],
            price: it.itemPrice,
          })),
        }),
      });

      let data;
      if (res.ok) {
        data = await res.json();
      } else {
        // 🔸 Local fallback demo rules (remove when backend ready)
        let disc = 0, shipOff = 0;
        if (code === "SAVE100" && subTotal >= 1000) disc = 100;
        if (code === "SHIPFREE" && subTotal >= 800) shipOff = Math.min(60, shippingBase);
        if (!disc && !shipOff) throw new Error("Invalid coupon");
        data = { ok: true, coupon: { code }, discountAmount: disc, shippingDiscount: shipOff };
      }

      if (data?.ok === false) throw new Error(data?.message || "Invalid coupon");

      setAppliedCoupon(data.coupon || { code });
      setCouponDiscount(Number(data.discountAmount || 0));
      setShippingDiscount(Number(data.shippingDiscount || 0));
      toast.success(`Coupon "${code}" applied`, { position: "top-center" });
    } catch (e) {
      setAppliedCoupon(null);
      setCouponDiscount(0);
      setShippingDiscount(0);
      toast.error(e.message || "Failed to apply coupon", { position: "top-center" });
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscount(0);
    setShippingDiscount(0);
    setCouponCode("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedDistrict) {
      toast.error("Please select a district.", { position: "top-center" });
      return;
    }
    if (!selectedOption) {
      toast.error("Please select a shipping option.", { position: "top-center" });
      return;
    }
    if (!fullAddress) {
      toast.error("Please provide a full address.", { position: "top-center" });
      return;
    }
    if (!cart.length) {
      toast.error("Your cart is empty.", { position: "top-center" });
      return;
    }

    const orderData = {
      userId: user.id,
      cartItems: cart.map((item) => ({
        productId: item.productId._id,
        quantity: quantities[item._id],
        price: item.itemPrice,
        selectedSize: item.selectedSize,
        selectedWeight: item.selectedWeight,
        selectedColor: item.selectedColor,
      })),
      district: selectedDistrict,
      shippingOption: selectedOption,
      paymentMethod: "Cash on Delivery",
      // ✅ coupon applied values
      coupon: appliedCoupon?.code || null,
      discounts: { productDiscount: couponDiscount, shippingDiscount },
      shippingCost: shippingAfterCoupon,
      totalCost: totalPrice,
      customer: {
        name: user?.name || "",
        email: user?.email || "",
        mobile: user?.mobile || "",
      },
      address: fullAddress,
    };

    try {
      setSubmitting(true);
      const res = await fetch(`${import.meta.env.VITE_APP_SERVER_URL}api/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        toast.success("Order placed successfully!", { position: "top-center" });
        navigate("/dashboard/order");
      } else {
        const err = await res.json().catch(() => ({}));
        toast.error(err.message || "Failed to place order. Please try again.", {
          position: "top-center",
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Network error. Please try again.", { position: "top-center" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      {/* <div className="flex flex-col items-center border-b bg-white py-4 sm:flex-row sm:px-10 lg:px-20 xl:px-32 font-poppins">
        <span className="text-2xl font-bold text-gray-800">Product Order Page</span>
        <div className="mt-4 py-2 text-xs sm:mt-0 sm:ml-auto sm:text-base">
          <div className="relative">
            <ul className="relative flex w-full items-center justify-between space-x-2 sm:space-x-4">
              <li className="flex items-center space-x-3 text-left sm:space-x-4">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-200 text-xs font-semibold text-emerald-700">✓</span>
                <span className="font-semibold text-gray-900">Shop</span>
              </li>
              <span className="h-4 w-4 text-gray-400">›</span>
              <li className="flex items-center space-x-3 text-left sm:space-x-4">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-600 text-xs font-semibold text-white ring ring-gray-600 ring-offset-2">2</span>
                <span className="font-semibold text-gray-900">Shipping</span>
              </li>
            </ul>
          </div>
        </div>
      </div> */}

      {/* Main grid */}
      <div className="grid lg:grid-cols-2 lg:px-10 xl:px-20 font-poppins">
        {/* Left: Order Summary */}
        <div className="px-4 pt-8 w-[350px] md:w-full">
          {/* <p className="text-xl font-medium">Order Summary</p>
          <p className="text-gray-400">Check your items. And select a suitable shipping method.</p> */}

          <div className="mt-8 rounded-lg border border-purple-400 bg-white px-2 py-1 md:py-4 w-[350px] md:w-full">
            {cart.map((item) => (
              <div key={item._id} className="flex items-center flex-row rounded-lg bg-white lg:flex-row">
                <img
                  className="m-2 lg:h-24 lg:w-28 h-16 w-16 rounded-md border object-cover object-center"
                  src={item?.productId?.productImage}
                  alt={item?.productId?.productName}
                />
                <div className="flex md:w-full w-64 flex-col px-4 py-4">
                  <span className="font-medium">
                    {item?.productId?.productName?.length > 34
                      ? `${item.productId?.productName.slice(0, 34)}...`
                      : item?.productId?.productName}
                  </span>

                  <div className="flex items-center justify-start space-x-5 md:space-x-0 md:justify-between">
                    <div className="text-center py-4">
                      <h4 className="text-base font-semibold text-gray-800">TK {item.itemPrice}</h4>
                    </div>

                    <div className="text-center py-4">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleDecrease(item._id)}
                          className="flex items-center justify-center w-5 h-5 bg-blue-600 outline-none rounded-full"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-2 fill-white" viewBox="0 0 124 124">
                            <path d="M112 50H12C5.4 50 0 55.4 0 62s5.4 12 12 12h100c6.6 0 12-5.4 12-12s-5.4-12-12-12z"></path>
                          </svg>
                        </button>

                        <span className="font-bold text-sm leading-[18px]">{quantities[item._id]}</span>

                        <button
                          type="button"
                          onClick={() => handleIncrease(item._id)}
                          className="flex items-center justify-center w-5 h-5 bg-blue-600 outline-none rounded-full"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-2 fill-white" viewBox="0 0 42 42">
                            <path d="M37.059 16H26V4.941C26 2.224 23.718 0 21 0s-5 2.224-5 4.941V16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5H16v11.059C16 39.776 18.282 42 21 42s5-2.224 5-4.941V26h11.059C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z"></path>
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div
                      onClick={() => handleDelete(item._id)}
                      className="flex justify-center items-center w-8 h-8 bg-red-100 rounded-full cursor-pointer hover:bg-red-200 md:ml-4 ml-0"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 fill-red-500" viewBox="0 0 24 24">
                        <path d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"></path>
                        <path d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Payment method (COD) */}
          <p className="mt-8 text-lg font-medium">Select Payment Methods</p>
          <div className="mt-5 grid gap-5">
            <div className="relative w-[350px] md:w-full">
              <input className="peer hidden" id="radio_cod" type="radio" name="radio" defaultChecked />
              <span className="peer-checked:border-blue-600 absolute right-4 top-1/2 box-content block h-3 w-3 -translate-y-1/2 rounded-full border-8 border-gray-300 bg-white"></span>
              <label
                className="peer-checked:border-2 peer-checked:border-purple-600 peer-checked:bg-gray-50 flex cursor-pointer select-none rounded-lg border border-gray-300 p-4"
                htmlFor="radio_cod"
              >
                <div className="flex items-center ml-2">
                  <img className="h-12 w-12" src={cash} alt="Cash on Delivery" />
                  <div className="ml-5">
                    <span className="mt-2 font-semibold">Cash on Delivery</span>
                    <p className="text-slate-500 text-sm leading-6">Delivery: 2-3 Days</p>
                  </div>
                </div>
              </label>
            </div>

            <p className="mt-8 text-lg font-medium">Select Shipping Location</p>
            <div className="flex items-center justify-between py-4">
              <div className="flex gap-3 w-[350px] md:w-full">
                <label
                  className={`flex items-center font-poppins justify-between px-3 gap-2 p-2 w-56 border rounded-md cursor-pointer transition-colors ${
                    selectedOption === "inside" ? "border-blue-500 bg-blue-50" : "border-gray-300"
                  }`}
                  onClick={() => setShipOption("inside")}
                >
                  <span className="text-[16px] font-medium">Inside Dhaka</span>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                      selectedOption === "inside"
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 border-purple-500"
                        : "border-gray-300"
                    }`}
                  />
                </label>
                <label
                  className={`flex items-center justify-between px-3 gap-2 p-2 w-56 border rounded-md cursor-pointer transition-colors ${
                    selectedOption === "outside" ? "border-blue-500 bg-blue-50" : "border-gray-300"
                  }`}
                  onClick={() => setShipOption("outside")}
                >
                  <span className="text-[16px] font-medium">Outside Dhaka</span>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                      selectedOption === "outside"
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 border-purple-500"
                        : "border-gray-300"
                    }`}
                  />
                </label>
              </div>

              <h2 className="text-sm font-bold hidden md:block">TK {shippingAfterCoupon}</h2>
            </div>

          
            <div className="mt-2 rounded-lg border bg-white p-3">
              <label className="text-sm font-medium">Have a coupon?</label>
              <div className="mt-2 flex gap-2">
                <input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter coupon code"
                  className="flex-1 rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {appliedCoupon ? (
                  <button type="button" onClick={removeCoupon} className="px-3 py-2 rounded-md border">
                    Remove
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={applyCoupon}
                    disabled={couponLoading || !couponCode.trim()}
                    className="px-3 py-2 rounded-md bg-indigo-600 text-white disabled:opacity-60"
                  >
                    {couponLoading ? "Applying…" : "Apply"}
                  </button>
                )}
              </div>
              {appliedCoupon && (
                <div className="mt-2 text-sm text-emerald-700">
                  Applied: <b>{appliedCoupon.code}</b> — Saved TK {couponDiscount}
                  {shippingDiscount > 0 && <> + Shipping off TK {shippingDiscount}</>}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <form onSubmit={handleSubmit} className="mt-10 bg-gray-50 px-4 pt-8 lg:mt-0">
          <p className="text-xl font-medium">Payment Details</p>
          <p className="text-gray-400">Complete your order by providing your payment details.</p>

          <div>
            {/* Name */}
            <label htmlFor="name" className="mt-4 mb-2 block text-sm font-medium">
              Full Name
            </label>
            <div className="relative">
              <input
                type="text"
                name="name"
                className="w-full rounded-md border border-gray-200 px-4 py-3 pl-11 text-sm shadow-sm outline-none focus:z-10 focus:border-blue-500 focus:ring-blue-500"
                placeholder="your full name"
                defaultValue={user?.name || ""}
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 inline-flex items-center px-3">
                <FaUser className="text-gray-300" />
              </div>
            </div>

            {/* Email */}
            <label htmlFor="email" className="mt-4 mb-2 block text-sm font-medium">
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                className="w-full rounded-md border border-gray-200 px-4 py-3 pl-11 text-sm shadow-sm outline-none focus:z-10 focus:border-blue-500 focus:ring-blue-500"
                placeholder="your.email@gmail.com"
                defaultValue={user?.email || ""}
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 inline-flex items-center px-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none">
                  <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
            </div>

            {/* Phone */}
            <label htmlFor="mobile" className="mt-4 mb-2 block text-sm font-medium">
              Phone No
            </label>
            <div className="relative">
              <input
                type="tel"
                name="mobile"
                className="w-full rounded-md border border-gray-200 px-4 py-3 pl-11 text-sm shadow-sm outline-none focus:z-10 focus:border-blue-500 focus:ring-blue-500"
                placeholder="Your 11 digit phone number"
                defaultValue={user?.mobile || ""}
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 inline-flex items-center px-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none">
                  <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
                </svg>
              </div>
            </div>

            {/* Address */}
            <label htmlFor="address" className="mt-4 mb-2 block text-sm font-medium">
              Full Address
            </label>
            <div className="relative">
              <input
                type="text"
                name="address"
                className="w-full rounded-md border border-gray-200 px-4 py-3 pl-11 text-sm shadow-sm outline-none focus:z-10 focus:border-blue-500 focus:ring-blue-500"
                placeholder="Your full address"
                onChange={(e) => setFullAddress(e.target.value)}
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 inline-flex items-center px-3">
                <FaAddressCard className="text-gray-300" />
              </div>
            </div>

            {/* District select */}
            <label htmlFor="billing-state" className="mt-4 mb-2 block text-sm font-medium">
              Select your District
            </label>
            <div className="flex flex-col sm:flex-row">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                name="billing-state"
                className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm shadow-sm outline-none focus:z-10 focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="">Select a district</option>
                {districts.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name} ({d.nameBn})
                  </option>
                ))}
              </select>
            </div>

            {/* Totals */}
            <div className="mt-6 border-t border-b py-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900">Subtotal</p>
                <p className="font-semibold text-gray-900">TK {subTotal}</p>
              </div>

              {couponDiscount > 0 && (
                <div className="flex items-center justify-between mt-1">
                  <p className="text-sm font-medium text-emerald-700">Coupon Discount</p>
                  <p className="font-semibold text-emerald-700">− TK {couponDiscount}</p>
                </div>
              )}

              {shippingDiscount > 0 && (
                <div className="flex items-center justify-between mt-1">
                  <p className="text-sm font-medium text-emerald-700">Shipping Discount</p>
                  <p className="font-semibold text-emerald-700">− TK {shippingDiscount}</p>
                </div>
              )}

              <div className="flex items-center justify-between mt-2">
                <p className="text-sm font-medium text-gray-900">Delivery Charge</p>
                <p className="font-semibold text-gray-900">TK {shippingAfterCoupon}.00</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm font-medium text-gray-900">Total</p>
              <p className="text-2xl font-semibold text-gray-900">TK {totalPrice}</p>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-4 mb-8 w-full rounded-md bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 font-medium text-white disabled:opacity-60"
          >
            {submitting ? "Placing…" : "Place Order"}
          </button>
        </form>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Checkout;
