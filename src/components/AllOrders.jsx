import React, { useEffect, useMemo, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import {
  FiSearch,
  FiRefreshCw,
  FiPackage,
  FiDollarSign,
  FiPhone,
  FiMapPin,
  FiClock,
} from "react-icons/fi";

const badgeClass = (s = "") => {
  const v = s.toLowerCase();
  if (v === "paid")
    return "bg-emerald-50 text-emerald-700 border border-emerald-200";
  if (v === "partial")
    return "bg-indigo-50 text-indigo-700 border border-indigo-200";
  if (v === "refunded")
    return "bg-rose-50 text-rose-700 border border-rose-200";
  return "bg-amber-50 text-amber-700 border border-amber-200"; // unpaid/unknown
};

const fmtBDT = (n) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(n || 0));

const fmtBDDateTime = (d) =>
  d
    ? new Intl.DateTimeFormat("en-GB", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Dhaka",
      }).format(new Date(d))
    : "—";

const AllOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const base = import.meta.env.VITE_APP_SERVER_URL || "";
      const url = base.endsWith("/") ? base : `${base}/`;
      const res = await axios.get(`${url}api/orders`);
      setOrders(res.data || []);
    } catch (err) {
      toast.error("Failed to fetch orders");
      console.error(err);
    }
  };

  // ---- Derived metrics for the stat cards (UI only) ----
  const { orderCount, totalAmount, uniqueCustomers, itemsSold } = useMemo(() => {
    const count = orders.length;
    const amount = orders.reduce(
      (sum, o) =>
        sum +
        (o.products || []).reduce(
          (s, it) => s + (Number(it?.price) || 0) * (Number(it?.quantity) || 0),
          0
        ),
      0
    );
    const customers = new Set(
      orders.map((o) => (o?.customer?.mobile ? String(o.customer.mobile) : ""))
    );
    const qty = orders.reduce(
      (sum, o) =>
        sum +
        (o.products || []).reduce((s, it) => s + (Number(it?.quantity) || 0), 0),
      0
    );

    return {
      orderCount: count,
      totalAmount: amount,
      uniqueCustomers: [...customers].filter(Boolean).length,
      itemsSold: qty,
    };
  }, [orders]);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-poppins text-gray-800">
            All Orders
          </h1>
          <p className="text-sm text-gray-500">
            Manage & review every order from one place.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              placeholder="Search by product, mobile, address (UI only)"
              className="pl-9 pr-3 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm w-72"
              readOnly
            />
          </div>
          <button
            onClick={fetchOrders}
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-gray-700 bg-white hover:bg-gray-50"
          >
            <FiRefreshCw className="text-gray-500" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stat cards row */}
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<FiPackage />} label="Orders" value={orderCount.toLocaleString()} />
        <StatCard
          icon={<FiDollarSign />}
          label="Total Amount"
          value={fmtBDT(totalAmount)}
        />
        <StatCard
          icon={<FiPhone />}
          label="Unique Customers"
          value={uniqueCustomers.toLocaleString()}
        />
        <StatCard icon={<FiMapPin />} label="Items Sold" value={itemsSold.toLocaleString()} />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs sticky top-0 z-10">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left font-medium">Customer & Contact</th>
                <th className="px-4 sm:px-6 py-3 text-left font-medium">Product</th>
                <th className="px-4 sm:px-6 py-3 text-left font-medium">SKU</th>
                <th className="px-4 sm:px-6 py-3 text-left font-medium">Qty</th>
                <th className="px-4 sm:px-6 py-3 text-left font-medium">Price</th>
                <th className="px-4 sm:px-6 py-3 text-right font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {orders?.map((order, oi) =>
                order.products?.map((item, pi) => {
                  const status = (order?.paymentStatus || "unpaid").toLowerCase();
                  return (
                    <tr key={`${oi}-${pi}`} className="hover:bg-indigo-50/30 transition">
                      {/* Customer & Contact */}
                      <td className="px-4 sm:px-6 py-3 align-top">
                        <div className="flex items-start gap-2">
                          <div className="min-w-0 space-y-1.5">
                            <div className="flex items-center gap-2">
                              <span className="flex items-center gap-1 font-medium text-slate-900">
                                <FiPhone className="text-indigo-500 w-4 h-4" />
                                {order?.customer?.mobile || "N/A"}
                              </span>
                              <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
                                Customer
                              </span>
                            </div>

                            <div className="flex items-start gap-1.5 text-slate-600 text-sm">
                              <FiMapPin className="mt-[2px] h-4 w-4 opacity-70" />
                              <span className="max-w-[320px] truncate">
                                {order?.address || "—"}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                              <FiClock className="h-4 w-4 opacity-70" />
                              <span>{fmtBDDateTime(order?.createdAt)}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Product */}
                      <td className="px-4 sm:px-6 py-3 text-gray-700">
                        <div className="font-medium">
                          {item?.product?.productName || "N/A"}
                        </div>
                      </td>

                      {/* SKU */}
                      <td className="px-4 sm:px-6 py-3 text-gray-500">
                        {item?.product?.sku || "—"}
                      </td>

                      {/* Qty */}
                      <td className="px-4 sm:px-6 py-3 text-gray-800">
                        {item?.quantity || 0}
                      </td>

                      {/* Price */}
                      <td className="px-4 sm:px-6 py-3 text-gray-800">
                        {fmtBDT(item?.price || 0)}
                      </td>

                      {/* Status (dynamic) */}
                      <td className="px-4 sm:px-6 py-3">
                        <div className="flex justify-end">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${badgeClass(
                              status
                            )}`}
                          >
                            {status}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ToastContainer position="top-center" autoClose={500} hideProgressBar />
    </div>
  );
};

function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-xl border bg-white shadow-sm">
      <div className="flex items-center gap-3 p-4">
        <div className="h-9 w-9 grid place-items-center rounded-lg bg-indigo-100 text-indigo-600">
          <span className="text-lg">{icon}</span>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wide text-gray-500">{label}</p>
          <p className="text-lg font-semibold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default AllOrders;
