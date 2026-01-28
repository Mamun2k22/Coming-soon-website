// src/pages/Buynow.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  FaAddressCard,
  FaUser,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaTimes,
} from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import cash from "../../src/assets/images/cash.png";
import { useUser } from "../hooks/userContext";
import districts from "../data/districts";

// helper: campaign active কিনা
const isCampaignActive = (c) => {
  if (!c?.active) return false;
  const now = Date.now();
  const start = c.startAt ? +new Date(c.startAt) : 0;
  const end = c.endAt ? +new Date(c.endAt) : 0;
  return (!start || now >= start) && (!end || now <= end);
};

// guest cart storage keys
const GUEST_CART_KEY = "guest_cart";
const GUEST_ID_KEY = "guest_id";

const money = (n) => `৳ ${Number(n || 0).toLocaleString()}`;

const Buynow = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useUser();

  const [openModal, setOpenModal] = useState(true);

  const [buynowItems, setBuynowItems] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");

  // ✅ 3 টি option: dhaka_inside | ctg_inside | outside
  const [selectedOption, setSelectedOption] = useState("dhaka_inside");

  const [fullAddress, setFullAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // guest/user customer inputs
  const [customerName, setCustomerName] = useState(user?.name || "");
  const [customerMobile, setCustomerMobile] = useState(user?.mobile || "");
  const [orderNote, setOrderNote] = useState("");

  // coupon states (optional)
  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [shippingDiscount, setShippingDiscount] = useState(0);

  // public shipping settings
  const [shipSettings, setShipSettings] = useState(null);

  // 1) Load items: state -> else guest cart
  useEffect(() => {
    const pd = location.state?.productDetails;

    if (pd) {
      const normalized = {
        productId: pd.productId || pd._id || pd.id,
        productName: pd.productName || pd.name,
        productImage: pd.productImage || pd.image,
        price: Number(pd.price) || 0,
        quantity: Number(pd.quantity) || 1,
        selectedSize: pd.selectedSize || null,
        selectedWeight: pd.selectedWeight || null,
        selectedColor: pd.selectedColor || null,
      };

      if (!normalized.productId) {
        toast.error("Product ID missing. আবার চেষ্টা করুন।", { position: "top-center" });
        setBuynowItems([]);
        return;
      }

      setBuynowItems([normalized]);
      setOpenModal(true);
      return;
    }

    // Fallback: guest cart checkout
    try {
      const raw = localStorage.getItem(GUEST_CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed) && parsed.length) {
        const items = parsed.map((it) => ({
          productId: it.productId || it._id || it.id,
          productName: it.productName || it.name,
          productImage: it.productImage || it.image,
          price: Number(it.price) || 0,
          quantity: Number(it.quantity) || 1,
          selectedSize: it.selectedSize || null,
          selectedWeight: it.selectedWeight || null,
          selectedColor: it.selectedColor || null,
        }));
        setBuynowItems(items);
        setOpenModal(true);
      } else {
        setBuynowItems([]);
      }
    } catch (e) {
      console.warn("guest cart parse failed:", e?.message);
      setBuynowItems([]);
    }
  }, [location.state?.productDetails]);

  // 2) fetch shipping settings (no auth)
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_APP_SERVER_URL}api/shipping-settings/public`
        );
        if (res.ok) {
          const settings = await res.json();
          setShipSettings(settings);
          console.log("Shipping settings loaded:", settings);
        }
      } catch (e) {
        console.warn("shipping settings fetch failed:", e?.message);
      }
    })();
  }, []);

  // subtotal
  const subTotal = useMemo(() => {
    return buynowItems.reduce((t, it) => {
      const price = Number(it.price) || 0;
      const qty = Number(it.quantity) || 1;
      return t + price * qty;
    }, 0);
  }, [buynowItems]);

  // ✅ UPDATED: shipping calculation - district optional
  // Buynow.jsx - shipping calculation part
const shippingBase = useMemo(() => {
  // ✅ ALWAYS use these static rates (screenshot অনুযায়ী)
  const STATIC_RATES = {
    dhaka_inside: 70,
    ctg_inside: 70,
    outside: 130
  };

  // Get base rate from static rates
  let base = STATIC_RATES[selectedOption] || 70;

  // ✅ Debug log
  console.log("Shipping Calculation:", {
    selectedOption,
    base,
    staticRates: STATIC_RATES,
    subTotal,
    selectedDistrict
  });

  const s = shipSettings;
  
  // শুধুমাত্র district select করা থাকলে এবং empty না হলে freeDistricts চেক করুন
  if (selectedDistrict && selectedDistrict.trim() !== "") {
    const freeDistricts = (s?.freeForDistricts || []).map(String);
    if (freeDistricts.includes(String(selectedDistrict))) {
      console.log("✅ Free shipping for district:", selectedDistrict);
      return 0;
    }
  }

  // ✅ Campaign active কিনা চেক করুন
  const campaign = s?.campaign;
  let threshold = Number(s?.freeThreshold || 0);
  
  if (isCampaignActive(campaign)) {
    const campaignThreshold = Number(campaign?.freeThreshold || 0);
    if (campaignThreshold > 0) {
      threshold = campaignThreshold;
      console.log("Using campaign threshold:", threshold);
    }
  }

  if (threshold > 0 && subTotal >= threshold) {
    console.log("✅ Free shipping threshold met:", threshold, "Subtotal:", subTotal);
    return 0;
  }

  console.log("✅ Final shipping base:", base);
  return base;
}, [shipSettings, selectedOption, selectedDistrict, subTotal]);

  const shippingAfterDiscount = Math.max(0, shippingBase - (shippingDiscount || 0));
  const subtotalAfterDiscount = Math.max(0, subTotal - (couponDiscount || 0));
  const totalPrice = subtotalAfterDiscount + shippingAfterDiscount;

  // optional: coupon apply
  const applyCoupon = async () => {
    const code = couponCode.trim();
    if (!code) return toast.info("কুপন কোড লিখুন।");

    setCouponLoading(true);
    try {
      const itemsPayload = buynowItems.map((it) => ({
        productId: it.productId,
        qty: Number(it.quantity) || 1,
        price: Number(it.price) || 0,
      }));

      const token = localStorage.getItem("token") || sessionStorage.getItem("token");

      const res = await fetch(
        `${import.meta.env.VITE_APP_SERVER_URL}api/cart/apply-coupon`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            code,
            subtotal: subTotal,
            shipping: shippingBase,
            items: itemsPayload,
            userId: user?._id || user?.id || null,
          }),
        }
      );

      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) || {};
        throw new Error(err.message || "Invalid coupon");
      }

      const data = await res.json();
      setAppliedCoupon(data.applied || data.coupon || { code });
      setCouponDiscount(Number(data.couponTotal ?? data.discountAmount ?? 0));
      setShippingDiscount(Number(data.shippingDiscount ?? data.shippingOff ?? 0));
      toast.success(data.message || "কুপন অ্যাপ্লাই হয়েছে!");
    } catch (e) {
      setAppliedCoupon(null);
      setCouponDiscount(0);
      setShippingDiscount(0);
      toast.error(e.message || "কুপন কাজ করেনি");
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscount(0);
    setShippingDiscount(0);
    setCouponCode("");
    toast.info("কুপন রিমুভ হয়েছে");
  };

  // ✅ UPDATED: handleSubmit - district optional, no validation
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!customerName.trim())
      return toast.error("আপনার নাম লিখুন", { position: "top-center" });
    if (!customerMobile.trim())
      return toast.error("মোবাইল নাম্বার লিখুন", { position: "top-center" });
    if (!fullAddress.trim())
      return toast.error("সম্পূর্ণ ঠিকানা লিখুন", { position: "top-center" });

    // ✅ Optional warning for city delivery without proper district
    if (selectedOption === "dhaka_inside" || selectedOption === "ctg_inside") {
      const d = String(selectedDistrict || "").toLowerCase();
      const isDhaka = d === "dhaka" || d === "ঢাকা";
      const isChittagong = d === "chittagong" || d === "chattogram" || d === "চট্টগ্রাম";

      if (selectedOption === "dhaka_inside" && selectedDistrict && !isDhaka) {
        const proceed = window.confirm(
          "আপনি ঢাকা সিটি ভিতরে ডেলিভারি নির্বাচন করেছেন, কিন্তু জেলা 'ঢাকা' নির্বাচন করেননি।\n\nজেলা 'ঢাকা' নির্বাচন না করেই অর্ডার করতে চান?"
        );
        if (!proceed) return;
      }

      if (selectedOption === "ctg_inside" && selectedDistrict && !isChittagong) {
        const proceed = window.confirm(
          "আপনি চট্টগ্রাম সিটি ভিতরে ডেলিভারি নির্বাচন করেছেন, কিন্তু জেলা 'চট্টগ্রাম' নির্বাচন করেননি।\n\nজেলা 'চট্টগ্রাম' নির্বাচন না করেই অর্ডার করতে চান?"
        );
        if (!proceed) return;
      }
    }

    const isLoggedIn = !!(user?._id || user?.id);
    
    // ✅ product ID validation
    for (const it of buynowItems) {
      const pid = it?.productId || it?._id || it?.id;
      if (!pid) {
        return toast.error("কার্টে একটি প্রোডাক্টের ID নেই। আবার যোগ করে অর্ডার করুন।", {
          position: "top-center",
        });
      }
    }

    const orderData = {
      userId: isLoggedIn ? user?._id || user?.id : null,
      guestId: !isLoggedIn ? localStorage.getItem(GUEST_ID_KEY) || null : null,

      cartItems: buynowItems.map((item) => ({
        productId: item.productId || item._id || item.id,
        quantity: Number(item.quantity) || 1,
        price: Number(item.price) || 0,
        selectedSize: item.selectedSize || null,
        selectedWeight: item.selectedWeight || null,
        selectedColor: item.selectedColor || null,
      })),

      // ✅ district optional - empty string বা null পাঠানো যায়
      district: selectedDistrict || null,

      // ✅ shipping options
      shippingOption: selectedOption === "outside" ? "outside" : "inside",
      shippingOptionDetailed: selectedOption,
      shippingCity:
        selectedOption === "dhaka_inside"
          ? "Dhaka"
          : selectedOption === "ctg_inside"
          ? "Chittagong"
          : null,

      paymentMethod: "Cash on Delivery",
      shippingCost: shippingAfterDiscount,
      totalCost: totalPrice,

      pricing: {
        subtotal: subTotal,
        couponDiscount,
        shippingBase,
        shippingDiscount,
        subtotalAfterDiscount,
      },

      coupon: appliedCoupon
        ? { code: appliedCoupon.code, id: appliedCoupon._id || null }
        : null,

      customer: {
        name: customerName.trim(),
        email: "",
        mobile: customerMobile.trim(),
      },

      address: fullAddress.trim(),
      note: orderNote?.trim() || "",
    };

    console.log("ORDER payload:", orderData);

    try {
      setSubmitting(true);

      const response = await fetch(
        `${import.meta.env.VITE_APP_SERVER_URL}api/order`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const oid = data?.order?._id;
        if (oid) localStorage.setItem("last_order_id", oid);

        toast.success("✅ অর্ডার সফলভাবে সম্পন্ন হয়েছে!", {
          position: "top-center",
        });

        if (!isLoggedIn) {
          localStorage.removeItem(GUEST_CART_KEY);
        }

        setOpenModal(false);

        if (isLoggedIn) {
          navigate("/dashboard/order");
        } else {
          navigate(`/my-order?orderId=${data?.order?._id || ""}`);
        }

        return;
      }

      const errorData = await response.json().catch(() => ({}));
      toast.error(
        "There was an issue placing the order: " +
          (errorData.message || "Please try again."),
        { position: "top-center" }
      );
      return;
    } catch (error) {
      console.error("Error submitting order:", error);
      toast.error("Network error. Please try again.", { position: "top-center" });
    } finally {
      setSubmitting(false);
    }
  };

  if (!buynowItems.length) {
    return (
      <div className="p-6 font-poppins">
        <p className="text-red-600 font-semibold">
          No product details provided. Please try again.
        </p>
        <button
          className="mt-4 px-4 py-2 rounded bg-gray-900 text-white"
          onClick={() => navigate("/cart")}
        >
          কার্টে ফিরে যান
        </button>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="font-poppins">
      {openModal && (
        <div className="fixed inset-0 z-[999] bg-black/40 flex items-center justify-center p-3 overscroll-contain">
          <div className="w-full max-w-[520px] bg-white rounded-xl shadow-xl overflow-hidden max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  ক্যাশ অন ডেলিভারিতে অর্ডার করুন
                </h3>
                <p className="text-xs text-gray-500">অর্ডার করতে আপনার তথ্য দিন</p>
              </div>
              <button
                className="p-2 rounded hover:bg-gray-100"
                onClick={() => {
                  setOpenModal(false);
                  navigate("/cart");
                }}
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1">
              <div className="max-h-[180px] overflow-y-auto pr-1">
                {buynowItems.map((it, idx) => (
                  <div key={idx} className="flex gap-3 py-2 border-b last:border-b-0">
                    <img
                      src={it.productImage || "https://via.placeholder.com/70"}
                      alt={it.productName || "Product"}
                      className="w-16 h-16 rounded border object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {it.productName || "Unknown Product"}
                      </p>
                      <div className="text-xs text-gray-600 mt-1 flex flex-wrap gap-x-3 gap-y-1">
                        <span>দাম: <b>{money(it.price)}</b></span>
                        <span>পরিমাণ: <b>{it.quantity}</b></span>
                        {it.selectedSize && <span>সাইজ: <b>{it.selectedSize}</b></span>}
                        {it.selectedWeight && <span>ওজন: <b>{it.selectedWeight}</b></span>}
                        {it.selectedColor && <span>কালার: <b>{it.selectedColor}</b></span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    আপনার নাম <span className="text-red-500">*</span>
                  </label>
                  <div className="relative mt-1">
                    <input
                      className="w-full rounded-md border px-3 py-2 pl-9 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                      placeholder="আপনার নাম লিখুন"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    মোবাইল নাম্বার <span className="text-red-500">*</span>
                  </label>
                  <div className="relative mt-1">
                    <input
                      className="w-full rounded-md border px-3 py-2 pl-9 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                      placeholder="01XXXXXXXXX"
                      value={customerMobile}
                      onChange={(e) => setCustomerMobile(e.target.value)}
                      required
                    />
                    <FaPhoneAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    সম্পূর্ণ ঠিকানা <span className="text-red-500">*</span>
                  </label>
                  <div className="relative mt-1">
                    <input
                      className="w-full rounded-md border px-3 py-2 pl-9 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                      placeholder="বাসা/রোড/এলাকা"
                      value={fullAddress}
                      onChange={(e) => setFullAddress(e.target.value)}
                      required
                    />
                    <FaAddressCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                {/* ✅ District field optional */}
                {/* <div>
                  <label className="text-sm font-semibold text-gray-700">
                    জেলা নির্বাচন করুন <span className="text-gray-500 text-xs">(ঐচ্ছিক)</span>
                  </label>
                  <div className="relative mt-1">
                    <select
                      className="w-full rounded-md border px-3 py-2 pl-9 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                    >
                      <option value="">জেলা নির্বাচন করুন (ঐচ্ছিক)</option>
                      {districts.map((d) => (
                        <option key={d.name} value={d.name}>
                          {d.name} ({d.nameBn})
                        </option>
                      ))}
                    </select>
                    <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    * ঢাকা/চট্টগ্রাম সিটি ডেলিভারি নিতে হলে সংশ্লিষ্ট জেলা নির্বাচন করুন (ঐচ্ছিক)
                  </p>
                </div> */}

                {/* ✅ 3 টি shipping option */}
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    শিপিং মেথড <span className="text-red-500">*</span>
                  </label>

                  <div className="mt-2 rounded-lg border overflow-hidden">
                    {/* Option 1: ঢাকা সিটি ভিতরে */}
                    <label className="flex items-center justify-between gap-3 px-3 py-3 border-b cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          checked={selectedOption === "dhaka_inside"}
                          onChange={() => setSelectedOption("dhaka_inside")}
                          required
                        />
                        <span className="text-sm font-medium">
                          ঢাকা সিটি ভিতরে
                        </span>
                      </div>
                      <span className="text-sm font-semibold">
                        {money(
                          (shipSettings?.insideDhakaRate !== undefined && 
                           shipSettings?.insideDhakaRate !== null && 
                           Number(shipSettings?.insideDhakaRate) > 0)
                            ? Number(shipSettings?.insideDhakaRate)
                            : 70
                        ).replace("৳", "Tk")}
                      </span>
                    </label>

                    {/* Option 2: চট্টগ্রাম সিটি ভিতরে */}
                    <label className="flex items-center justify-between gap-3 px-3 py-3 border-b cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          checked={selectedOption === "ctg_inside"}
                          onChange={() => setSelectedOption("ctg_inside")}
                          required
                        />
                        <span className="text-sm font-medium">
                          চট্টগ্রাম সিটি ভিতরে
                        </span>
                      </div>
                      <span className="text-sm font-semibold">
                        {money(
                          (shipSettings?.insideChittagongRate || shipSettings?.insideChattogramRate) !== undefined && 
                          (shipSettings?.insideChittagongRate || shipSettings?.insideChattogramRate) !== null && 
                          Number(shipSettings?.insideChittagongRate || shipSettings?.insideChattogramRate) > 0
                            ? Number(shipSettings?.insideChittagongRate || shipSettings?.insideChattogramRate)
                            : 70
                        ).replace("৳", "Tk")}
                      </span>
                    </label>

                    {/* Option 3: ঢাকা এবং চট্টগ্রাম সিটির বাইরে */}
                    <label className="flex items-center justify-between gap-3 px-3 py-3 cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          checked={selectedOption === "outside"}
                          onChange={() => setSelectedOption("outside")}
                          required
                        />
                        <span className="text-sm font-medium">
                          ঢাকা এবং চট্টগ্রাম সিটির বাইরে
                        </span>
                      </div>
                      <span className="text-sm font-semibold">
                        {money(
                          (shipSettings?.outsideDhakaRate !== undefined && 
                           shipSettings?.outsideDhakaRate !== null && 
                           Number(shipSettings?.outsideDhakaRate) > 0)
                            ? Number(shipSettings?.outsideDhakaRate)
                            : 130
                        ).replace("৳", "Tk")}
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    অর্ডার নোট (ঐচ্ছিক)
                  </label>
                  <input
                    className="w-full mt-1 rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="যেমন: সন্ধ্যায় ডেলিভারি করবেন"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                  />
                </div>

                {/* totals */}
                <div className="mt-2 rounded-lg border bg-gray-50 p-3 text-sm">
                  <div className="flex justify-between">
                    <span>সাবটোটাল</span>
                    <b>{money(subTotal)}</b>
                  </div>

                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>কুপন ডিসকাউন্ট</span>
                      <b>- {money(couponDiscount)}</b>
                    </div>
                  )}

                  <div className="flex justify-between mt-1">
                    <span>ডেলিভারি চার্জ</span>
                    <b>{money(shippingAfterDiscount)}</b>
                  </div>

                  <div className="flex justify-between mt-2 border-t pt-2 text-base">
                    <span className="font-bold">সর্বমোট</span>
                    <span className="font-extrabold text-orange-600">
                      {money(totalPrice)}
                    </span>
                  </div>
                </div>

                {/* submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-md bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 disabled:opacity-60"
                >
                  {submitting ? "অর্ডার হচ্ছে..." : `অর্ডার কনফার্ম করুন (${money(totalPrice)})`}
                </button>

                <div className="flex items-center gap-2 justify-center text-xs text-gray-500">
                  <img src={cash} alt="COD" className="h-5 w-5" />
                  <span>পেমেন্ট মেথড: ক্যাশ অন ডেলিভারি</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default Buynow;