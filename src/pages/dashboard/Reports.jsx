import { useEffect, useMemo, useState } from "react";
import { api } from "../../../src/api/lib/api";
import { downloadCSV, toQuery } from "../../api/lib/utils";
import ReportCard from "../../components/ReportCard";
import Table from "../../components/Table";
import Pagination from "../../components/Pagination";

const fmtBDT = (n) =>
  new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(Number(n || 0));

const dayISO = (d) => new Date(d).toISOString().slice(0, 10);

export default function Reports() {
  const [tab, setTab] = useState("invoices"); // invoices | orders

  // default: last 30 days
  const [from, setFrom] = useState(dayISO(Date.now() - 29 * 24 * 60 * 60 * 1000));
  const [to, setTo] = useState(dayISO(Date.now()));

  const [loadingSummary, setLoadingSummary] = useState(false);
  const [summary, setSummary] = useState(null);

  // invoices report state
  const [invStatus, setInvStatus] = useState(""); // paid/unpaid
  const [invPage, setInvPage] = useState(1);
  const [invLimit] = useState(20);
  const [invLoading, setInvLoading] = useState(false);
  const [invData, setInvData] = useState({ rows: [], total: 0 });

  // orders report state
  const [orderPay, setOrderPay] = useState(""); // paid/unpaid/partial/refunded
  const [orderQ, setOrderQ] = useState("");
  const [ordPage, setOrdPage] = useState(1);
  const [ordLimit] = useState(20);
  const [ordLoading, setOrdLoading] = useState(false);
  const [ordData, setOrdData] = useState({ rows: [], total: 0 });

  const refreshSummary = async () => {
    try {
      setLoadingSummary(true);
      const qs = toQuery({ from, to });
      const { data } = await api.get(`/reports/summary?${qs}`);
      setSummary(data);
    } finally {
      setLoadingSummary(false);
    }
  };

  const refreshInvoices = async (page = invPage) => {
    try {
      setInvLoading(true);
      const qs = toQuery({ from, to, status: invStatus, page, limit: invLimit });
      const { data } = await api.get(`/reports/invoices?${qs}`);
      setInvData(data);
    } finally {
      setInvLoading(false);
    }
  };

  const refreshOrders = async (page = ordPage) => {
    try {
      setOrdLoading(true);
      const qs = toQuery({
        from,
        to,
        paymentStatus: orderPay,
        q: orderQ,
        page,
        limit: ordLimit,
      });
      const { data } = await api.get(`/reports/orders?${qs}`);
      setOrdData(data);
    } finally {
      setOrdLoading(false);
    }
  };

  useEffect(() => {
    refreshSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to]);

  useEffect(() => {
    // invoices tab: reset page on filter change
    setInvPage(1);
    refreshInvoices(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to, invStatus]);

  useEffect(() => {
    setOrdPage(1);
    refreshOrders(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to, orderPay]);

  const invoiceColumns = useMemo(
    () => [
      {
        key: "id",
        label: "Invoice",
        render: (r) => (
          <span className="font-medium text-gray-900">#{String(r?._id).slice(-6)}</span>
        ),
      },
      {
        key: "user",
        label: "User",
        render: (r) => (
          <div>
            <div className="font-medium">{r?.userId?.name || "Guest"}</div>
            <div className="text-xs text-gray-500">{r?.userId?.mobile || "-"}</div>
          </div>
        ),
      },
      { key: "totalAmount", label: "Total", render: (r) => `BDT ${fmtBDT(r?.totalAmount)}` },
      {
        key: "status",
        label: "Status",
        render: (r) => (
          <span
            className={[
              "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
              r?.status === "paid"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-amber-100 text-amber-700",
            ].join(" ")}
          >
            {r?.status}
          </span>
        ),
      },
      {
        key: "issuedAt",
        label: "Issued",
        render: (r) => (r?.issuedAt ? new Date(r.issuedAt).toLocaleString() : "-"),
      },
      {
        key: "paidAt",
        label: "Paid At",
        render: (r) => (r?.paidAt ? new Date(r.paidAt).toLocaleString() : "-"),
      },
    ],
    []
  );

  const orderColumns = useMemo(
    () => [
      {
        key: "id",
        label: "Order",
        render: (r) => (
          <span className="font-medium text-gray-900">#{String(r?._id).slice(-6)}</span>
        ),
      },
      {
        key: "customer",
        label: "Customer",
        render: (r) => (
          <div>
            <div className="font-medium">{r?.customer?.name || "-"}</div>
            <div className="text-xs text-gray-500">{r?.customer?.mobile || "-"}</div>
          </div>
        ),
      },
      {
        key: "address",
        label: "Address",
        render: (r) => (
          <div className="max-w-[280px] truncate" title={r?.address || ""}>
            {r?.address || "-"}
          </div>
        ),
      },
      { key: "totalPrice", label: "Total", render: (r) => `BDT ${fmtBDT(r?.totalPrice)}` },
      {
        key: "paymentStatus",
        label: "Payment",
        render: (r) => (
          <span className="inline-flex rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
            {r?.paymentStatus || "unpaid"}
          </span>
        ),
      },
      {
        key: "createdAt",
        label: "Created",
        render: (r) => (r?.createdAt ? new Date(r.createdAt).toLocaleString() : "-"),
      },
    ],
    []
  );

  const exportInvoicesCSV = () => {
    const rows = (invData?.rows || []).map((r) => ({
      invoiceId: r?._id,
      userName: r?.userId?.name || "Guest",
      userMobile: r?.userId?.mobile || "",
      totalAmount: r?.totalAmount || 0,
      status: r?.status || "",
      issuedAt: r?.issuedAt || "",
      paidAt: r?.paidAt || "",
      orderId: r?.orderId || "",
    }));
    downloadCSV(`invoices_${from}_to_${to}.csv`, rows);
  };

  const exportOrdersCSV = () => {
    const rows = (ordData?.rows || []).map((r) => ({
      orderId: r?._id,
      customerName: r?.customer?.name || "",
      customerMobile: r?.customer?.mobile || "",
      address: r?.address || "",
      district: r?.district || "",
      shippingOption: r?.shippingOptionDetailed || r?.shippingOption || "",
      totalPrice: r?.totalPrice || 0,
      paymentStatus: r?.paymentStatus || "",
      orderStatus: r?.orderStatus || "",
      createdAt: r?.createdAt || "",
      paidAt: r?.paidAt || "",
    }));
    downloadCSV(`orders_${from}_to_${to}.csv`, rows);
  };

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Reports</h1>
          <p className="text-sm text-gray-500">Sales summary & exportable reports</p>
        </div>

        {/* Date filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2">
            <span className="text-xs text-gray-500">From</span>
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="text-sm outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2">
            <span className="text-xs text-gray-500">To</span>
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="text-sm outline-none"
            />
          </div>

          <button
            onClick={() => {
              refreshSummary();
              tab === "invoices" ? refreshInvoices(1) : refreshOrders(1);
            }}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <ReportCard
          title="Orders"
          value={loadingSummary ? "…" : summary?.orders ?? 0}
          sub="Total orders in range"
        />
        <ReportCard
          title="Total Paid Amount"
          value={loadingSummary ? "…" : `BDT ${fmtBDT(summary?.totalPaidAmount)}`}
          sub={`Paid invoices: ${summary?.paidInvoices ?? 0}`}
        />
        <ReportCard
          title="Unique Customers"
          value={loadingSummary ? "…" : summary?.uniqueCustomers ?? 0}
          sub="User/guest/mobile based"
        />
        <ReportCard
          title="Items Sold"
          value={loadingSummary ? "…" : summary?.itemsSold ?? 0}
          sub={`Unpaid due: BDT ${fmtBDT(summary?.unpaidAmount)}`}
        />
      </div>

      {/* Tabs */}
      <div className="mt-6 flex items-center gap-2">
        <button
          onClick={() => setTab("invoices")}
          className={[
            "rounded-xl px-4 py-2 text-sm font-medium",
            tab === "invoices" ? "bg-gray-900 text-white" : "border bg-white text-gray-700",
          ].join(" ")}
        >
          Invoice Report
        </button>
        <button
          onClick={() => setTab("orders")}
          className={[
            "rounded-xl px-4 py-2 text-sm font-medium",
            tab === "orders" ? "bg-gray-900 text-white" : "border bg-white text-gray-700",
          ].join(" ")}
        >
          Order Report
        </button>
      </div>

      {/* Tab content */}
      {tab === "invoices" ? (
        <div className="mt-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={invStatus}
                onChange={(e) => setInvStatus(e.target.value)}
                className="rounded-xl border bg-white px-3 py-2 text-sm"
              >
                <option value="">All status</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={exportInvoicesCSV}
                className="rounded-xl border bg-white px-4 py-2 text-sm font-medium"
              >
                Export CSV
              </button>
              <button
                onClick={() => refreshInvoices(invPage)}
                className="rounded-xl border bg-white px-4 py-2 text-sm font-medium"
              >
                {invLoading ? "Loading..." : "Reload"}
              </button>
            </div>
          </div>

          <div className="mt-3">
            <Table columns={invoiceColumns} rows={invData?.rows || []} />
            <Pagination
              page={invPage}
              limit={invLimit}
              total={invData?.total || 0}
              onPage={(p) => {
                setInvPage(p);
                refreshInvoices(p);
              }}
            />
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={orderPay}
                onChange={(e) => setOrderPay(e.target.value)}
                className="rounded-xl border bg-white px-3 py-2 text-sm"
              >
                <option value="">All payments</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
                {/* <option value="partial">Partial</option>
                <option value="refunded">Refunded</option> */}
              </select>

              <input
                value={orderQ}
                onChange={(e) => setOrderQ(e.target.value)}
                placeholder="Search mobile / address"
                className="w-64 rounded-xl border bg-white px-3 py-2 text-sm"
              />

              <button
                onClick={() => {
                  setOrdPage(1);
                  refreshOrders(1);
                }}
                className="rounded-xl border bg-white px-4 py-2 text-sm font-medium"
              >
                Search
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={exportOrdersCSV}
                className="rounded-xl border bg-white px-4 py-2 text-sm font-medium"
              >
                Export CSV
              </button>
              <button
                onClick={() => refreshOrders(ordPage)}
                className="rounded-xl border bg-white px-4 py-2 text-sm font-medium"
              >
                {ordLoading ? "Loading..." : "Reload"}
              </button>
            </div>
          </div>

          <div className="mt-3">
            <Table columns={orderColumns} rows={ordData?.rows || []} />
            <Pagination
              page={ordPage}
              limit={ordLimit}
              total={ordData?.total || 0}
              onPage={(p) => {
                setOrdPage(p);
                refreshOrders(p);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
