// src/components/PromoBanner.jsx
import { useState } from "react";
import { FiHeadphones, FiX } from "react-icons/fi";

export default function PromoBanner({
  supportPhone = "tel:+8801321208940",
  whatsappPhone = "https://wa.me/8801321208940",
}) {
  // "full" | "mini"
  const [mode, setMode] = useState("full");
  const minimize = () => setMode("mini");

  return (
    <div
      className="sticky top-0 z-50"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
      role="region"
      aria-label="Promotional banner"
    >
      <div className="bg-gradient-to-r from-[#057725] to-[#059C31] text-white">
        <div className="relative mx-auto max-w-7xl px-3 sm:px-4">
          {/* Close / minimize */}
          {/* <button
            type="button"
            onClick={minimize}
            className="absolute right-2 top-2 md:top-3 inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 w-8 h-8"
            aria-label="Minimize banner"
          >
            <FiX />
          </button> */}

          {mode === "full" ? (
            <>
              {/* ===== Desktop / Tablet ===== */}
              <div className="hidden md:flex items-center justify-between gap-6 py-3">
                {/* ✅ Bangla text only */}
                <span className="text-sm font-semibold">
                  আমাদের যে কোন পণ্য অর্ডার করতে কল বা{" "}
                  <a
                    href={whatsappPhone}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    WhatsApp
                  </a>{" "}
                  করুন: +8801321208940 | হট লাইন: 0 9613-755766
                </span>

                {/* ✅ Call Support design unchanged */}
                <a
                  href={supportPhone}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-indigo-700 px-4 py-1.5 text-sm font-semibold hover:bg-white/90"
                >
                  <FiHeadphones className="text-lg" />
                  Call Support
                </a>
              </div>

              {/* ===== Mobile ===== */}
              <div className="md:hidden py-2 flex flex-col gap-2">
                <span className="text-[12px] font-semibold leading-snug">
                  আমাদের যে কোন পণ্য অর্ডার করতে কল বা{" "}
                  <a
                    href={whatsappPhone}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    WhatsApp
                  </a>{" "}
                  করুন: +8801321208940 | হট লাইন: 0 9613-755766
                </span>

                <a
                  href={supportPhone}
                  className="self-end inline-flex items-center gap-1 rounded-full bg-white text-indigo-700 px-2.5 py-1 text-[11px] font-semibold"
                >
                  <FiHeadphones className="text-sm" />
                  Call
                </a>
              </div>
            </>
          ) : (
            /* ===== MINI MODE ===== */
            <div className="py-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold">
                  কল / WhatsApp: +8801321208940 | হট লাইন: 0 9613-755766
                </span>

                <a
                  href={supportPhone}
                  className="inline-flex items-center gap-1 rounded-full bg-white text-indigo-700 px-2 py-0.5 text-[11px] font-semibold"
                >
                  <FiHeadphones className="text-[13px]" />
                  Call
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
