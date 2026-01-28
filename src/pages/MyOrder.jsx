import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const money = (n) => `৳ ${Number(n || 0).toLocaleString()}`;

const LAST_ORDER_KEY = "last_order_id";

// ✅ show short id like: 69693a88…a56c53
const shortId = (id = "", head = 8, tail = 6) => {
  const s = String(id || "");
  if (s.length <= head + tail + 1) return s;
  return `${s.slice(0, head)}…${s.slice(-tail)}`;
};

const MyOrder = () => {
  const [params] = useSearchParams();
const shortOrderId5 = (id = "") => String(id || "").slice(-5);

  const orderIdFromQuery = params.get("orderId");
  const orderIdFromStorage = localStorage.getItem(LAST_ORDER_KEY);
  const orderId = orderIdFromQuery || orderIdFromStorage || "";

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setErr("");

        if (!orderId) {
          setOrder(null);
          setErr("");
          return;
        }

        const res = await fetch(
          `${import.meta.env.VITE_APP_SERVER_URL}api/order/${orderId}`
        );

        if (!res.ok) {
          const e = await res.json().catch(() => ({}));
          throw new Error(e.message || "Order not found");
        }

        const data = await res.json();
        const saved = data?.order || data;

        setOrder(saved);

        if (saved?._id) localStorage.setItem(LAST_ORDER_KEY, saved._id);
      } catch (e) {
        setErr(e.message || "Something went wrong");
        setOrder(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [orderId]);

  const view = useMemo(() => {
    const o = order || {};

    const total =
      o.totalCost ??
      o.totalPrice ??
      o.total ??
      o.grandTotal ??
      o.pricing?.total ??
      0;

    const shipping =
      o.shippingCost ??
      o.deliveryCharge ??
      o.shipping ??
      o.pricing?.shippingAfterDiscount ??
      o.pricing?.shippingBase ??
      o.shippingCharge ??
      0;

    const subtotal =
      o.pricing?.subtotal ??
      (Number(total || 0) - Number(shipping || 0)) ??
      0;

    const address = o.address || o.fullAddress || o.deliveryAddress || "";

    const customerName = o.customer?.name || o.name || o.customerName || "";
    const customerMobile =
      o.customer?.mobile || o.mobile || o.customerMobile || "";

    const payment = o.paymentMethod || o.payment || "Cash on Delivery";

    const itemsRaw = o.products || o.cartItems || o.items || [];
    const items = Array.isArray(itemsRaw) ? itemsRaw : [];

    return {
      total,
      shipping,
      subtotal,
      address,
      customerName,
      customerMobile,
      payment,
      items,
      raw: o,
    };
  }, [order]);

  const handleCopyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(orderId);
      // ছোট toast-like feedback (no library)
      alert("Order ID copied!");
    } catch {
      alert("Copy failed");
    }
  };

  if (loading) {
    return (
      <div className="p-6 font-poppins">
        <div className="max-w-3xl mx-auto">
          <p className="text-gray-600">Loading your order...</p>
        </div>
      </div>
    );
  }

  if (!orderId || (!order && !err)) {
    return (
      <div className="p-6 font-poppins">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
          <p className="mt-2 text-gray-700 font-semibold">No order found.</p>
          <p className="text-sm text-gray-500 mt-1">
            আপনি এখনও কোনো অর্ডার করেননি অথবা অর্ডার আইডি পাওয়া যায়নি।
          </p>

          <div className="mt-5 flex gap-3 flex-wrap">
            <Link className="px-4 py-2 rounded bg-gray-900 text-white" to="/">
              Continue Shopping
            </Link>
            <Link className="px-4 py-2 rounded border" to="/cart">
              Back to Cart
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (err) {
    return (
      <div className="p-6 font-poppins">
        <div className="max-w-3xl mx-auto">
          <p className="text-red-600 font-semibold">{err}</p>
          <div className="mt-4 flex gap-3">
            <Link className="px-4 py-2 rounded bg-gray-900 text-white" to="/cart">
              Back to Cart
            </Link>
            <Link className="px-4 py-2 rounded border" to="/">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 font-poppins">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900">My Order</h1>

        {/* ✅ Short order id + copy */}
        <div className="mt-1 flex items-center gap-2 text-sm text-gray-600">
          <span>Order ID:</span>

          {/* short view but full id in title */}
     <span
  className="font-mono px-2 py-[2px] rounded bg-gray-100 text-gray-800"
  title={orderId}
>
  {shortOrderId5(orderId)}
</span>


          <button
            type="button"
            onClick={handleCopyOrderId}
            className="text-xs px-2 py-1 rounded border hover:bg-gray-50 active:scale-95 transition"
          >
            Copy
          </button>
        </div>

        {/* summary */}
        <div className="mt-5 rounded-xl border bg-white p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-xl font-extrabold text-orange-600">
                {money(view.total)}
              </p>
            </div>

            <div className="text-sm text-gray-700">
              <p>
                <b>Payment:</b> {view.payment}
              </p>
              <p>
                <b>Delivery Charge:</b> {money(view.shipping)}
              </p>
            </div>
          </div>
        </div>

        {/* customer + address */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border bg-white p-4">
            <h3 className="font-bold text-gray-900">Customer</h3>
            <div className="mt-2 text-sm text-gray-700 space-y-1">
              <p>
                <b>Name:</b> {view.customerName || "—"}
              </p>
              <p>
                <b>Mobile:</b> {view.customerMobile || "—"}
              </p>
            </div>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <h3 className="font-bold text-gray-900">Delivery Address</h3>
            <div className="mt-2 text-sm text-gray-700 space-y-1">
              <p>{view.address || "—"}</p>
            </div>
          </div>
        </div>

        {/* items */}
        <div className="mt-4 rounded-xl border bg-white p-4">
          <h3 className="font-bold text-gray-900">Items</h3>

          {view.items.length === 0 ? (
            <p className="text-sm text-gray-600 mt-2">No items found.</p>
          ) : (
            <div className="mt-3 divide-y">
              {view.items.map((it, idx) => {
                const name =
                  it.productName ||
                  it.name ||
                  it?.product?.productName ||
                  it?.product?.name ||
                  it?.product?.title ||
                  "Product";

                const qty = Number(it.quantity || it.qty || 1);
                const price = Number(it.price || it.unitPrice || 0);

                return (
                  <div
                    key={idx}
                    className="py-3 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 truncate">
                        {name}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Qty: <b>{qty}</b>
                        {it.selectedSize ? (
                          <>
                            {" "}
                            • Size: <b>{it.selectedSize}</b>
                          </>
                        ) : null}
                        {it.selectedWeight ? (
                          <>
                            {" "}
                            • Weight: <b>{it.selectedWeight}</b>
                          </>
                        ) : null}
                        {it.selectedColor ? (
                          <>
                            {" "}
                            • Color: <b>{it.selectedColor}</b>
                          </>
                        ) : null}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-semibold">{money(price)}</p>
                      <p className="text-xs text-gray-500">
                        Line: {money(price * qty)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* pricing */}
        <div className="mt-4 rounded-xl border bg-gray-50 p-4">
          <h3 className="font-bold text-gray-900">Pricing</h3>
          <div className="mt-2 text-sm space-y-1">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <b>{money(view.subtotal)}</b>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <b>{money(view.shipping)}</b>
            </div>
            <div className="flex justify-between border-t pt-2 mt-2 text-base">
              <span className="font-bold">Total</span>
              <span className="font-extrabold text-orange-600">
                {money(view.total)}
              </span>
            </div>
          </div>
        </div>

        {/* actions */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="px-4 py-2 rounded bg-gray-900 text-white" to="/">
            Continue Shopping
          </Link>
          <Link className="px-4 py-2 rounded border" to="/cart">
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MyOrder;
