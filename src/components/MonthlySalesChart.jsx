// src/components/MonthlySalesChart.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
  LabelList,
  Cell,
} from "recharts";

const fallbackData = [
  { name: "Jan", sales: 50 },
  { name: "Feb", sales: 120 },
  { name: "Mar", sales: 500 },
  { name: "Apr", sales: 280 },
  { name: "May", sales: 450 },
  { name: "Jun", sales: 150 },
  { name: "Jul", sales: 270 },
  { name: "Aug", sales: 230 },
  { name: "Sep", sales: 670 },
  { name: "Oct", sales: 480 },
  { name: "Nov", sales: 580 },
  { name: "Dec", sales: 1100 },
];

function currencyFmt(symbol, value) {
  return `${symbol}${Intl.NumberFormat(undefined, {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value || 0)}`;
}
function numberFmt(symbol, value) {
  return `${symbol}${(value || 0).toLocaleString()}`;
}
function getStats(arr) {
  const values = arr.map((d) => d.sales || 0);
  const total = values.reduce((a, b) => a + b, 0);
  const avg = values.length ? total / values.length : 0;
  const max = Math.max(...values);
  const maxIndex = values.indexOf(max);
  return { avg, max, maxIndex };
}

const TooltipCard = ({ active, payload, label, currency }) => {
  if (active && payload && payload.length) {
    const v = payload[0].value;
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-sm">
        <div className="text-xs text-gray-500">{label}</div>
        <div className="text-sm font-semibold">{numberFmt(currency, v)}</div>
      </div>
    );
  }
  return null;
};

/**
 * Props:
 * - title: string
 * - currency: fallback currency symbol (API থাকলে API থেকে আসবে)
 * - height: number (chart height in px)
 * - year: number (কোন বছরের ডেটা)
 * - useApi: boolean (true হলে API থেকে নেবে, false হলে data prop/fallbackData)
 * - data: manual data override [{name:'Jan', sales:123}, ...]
 */
export default function MonthlySalesChart({
  title = "Sales statistics",
  currency: fallbackCurrency = "৳",
  height = 320,
  year = new Date().getFullYear(),
  useApi = true,
  data: manualData,
}) {
  const [apiData, setApiData] = useState(null);
  const [apiCurrency, setApiCurrency] = useState(fallbackCurrency);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // Fetch from backend (admin-only route you added)
  useEffect(() => {
    if (!useApi) return;
    const ac = new AbortController();
    (async () => {
      try {
        setLoading(true);
        setErr("");
        const token =
          localStorage.getItem("token") || sessionStorage.getItem("token");
        const res = await fetch(
          `${import.meta.env.VITE_APP_SERVER_URL}api/admin/analytics/monthly-sales?year=${year}`,
          {
            headers: {
              "Content-Type": "application/json",
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            signal: ac.signal,
          }
        );
        if (!res.ok) {
          const j = await res.json().catch(() => ({}));
          throw new Error(j.message || "Failed to load sales data");
        }
        const j = await res.json();
        setApiData(j?.series || null);
        setApiCurrency(j?.currency || fallbackCurrency);
      } catch (e) {
        setErr(e.message || "Network error");
        setApiData(null);
        setApiCurrency(fallbackCurrency);
      } finally {
        setLoading(false);
      }
    })();
    return () => ac.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, useApi]);

  // Choose the dataset in this exact priority to keep UI identical
  const data = useMemo(
    () => manualData || apiData || fallbackData,
    [manualData, apiData]
  );
  const currency = apiCurrency || fallbackCurrency;

  const { avg, max, maxIndex } = getStats(data);

  return (
    <div className="bg-white rounded-2xl shadow p-6 border border-orange-400">
      <h2 className="text-lg font-bold mb-2 font-quicksand flex items-center gap-2">
        {title}
        <span className="text-xs font-medium text-gray-500">
          (avg {currencyFmt(currency, avg)})
        </span>
      </h2>

      <div className="text-xs text-gray-500 mb-4">
        Monthly totals — hover bars for details
        {loading && <span className="ml-2 text-indigo-500">• loading…</span>}
        {err && (
          <span className="ml-2 text-rose-500" title={err}>
            • fallback
          </span>
        )}
      </div>

      <div className="h-[320px]" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 12, right: 16, left: 8, bottom: 8 }}>
            <defs>
              {/* Primary gradient: teal */}
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.95} />
                <stop offset="100%" stopColor="#0d9488" stopOpacity={0.75} />
              </linearGradient>
              {/* Highlighted gradient: stronger teal/blue */}
              <linearGradient id="barGradientMax" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.95} />
                <stop offset="100%" stopColor="#0284c7" stopOpacity={0.85} />
              </linearGradient>
              <filter id="barShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodOpacity="0.18" />
              </filter>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              tick={{ fill: "#6b7280", fontSize: 12 }}
              axisLine={{ stroke: "#e5e7eb" }}
              tickLine={{ stroke: "#e5e7eb" }}
            />
            <YAxis
              tickFormatter={(v) => currencyFmt(currency, v)}
              tick={{ fill: "#6b7280", fontSize: 12 }}
              axisLine={{ stroke: "#e5e7eb" }}
              tickLine={{ stroke: "#e5e7eb" }}
            />
            <Tooltip
              cursor={{ fill: "rgba(0,0,0,0.02)" }}
              content={<TooltipCard currency={currency} />}
            />

            {avg > 0 && (
              <ReferenceLine
                y={avg}
                stroke="#ef4444"
                strokeDasharray="4 4"
                label={{
                  value: `Avg ${currencyFmt(currency, avg)}`,
                  position: "insideTopRight",
                  fill: "#ef4444",
                  fontSize: 12,
                }}
              />
            )}

            <Bar
              dataKey="sales"
              radius={[8, 8, 0, 0]}
              shapeRendering="geometricPrecision"
              isAnimationActive
              animationBegin={120}
              animationDuration={700}
              filter="url(#barShadow)"
            >
              <LabelList
                dataKey="sales"
                position="top"
                className="fill-current"
                formatter={(v) => currencyFmt(currency, v)}
                style={{ fontSize: 11, fontWeight: 600, fill: "#374151" }}
              />
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={index === maxIndex ? "url(#barGradientMax)" : "url(#barGradient)"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
