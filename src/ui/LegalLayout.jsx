import React from "react";

export default function LegalLayout({ title, eyebrow, subtitle, children }) {
  return (
    <div className="min-h-screen bg-[#07140f] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_20%_10%,rgba(16,185,129,0.22),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_80%_30%,rgba(34,197,94,0.14),transparent_55%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:36px_36px]" />
      </div>

      <div className="relative mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur sm:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_500px_at_10%_10%,rgba(16,185,129,0.22),transparent_60%)]" />
          <div className="relative">
            {eyebrow ? (
              <p className="text-xs font-semibold tracking-[0.25em] text-emerald-200/90">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
                {subtitle}
              </p>
            ) : null}
          </div>
        </header>

        <main className="mt-6 space-y-6">{children}</main>

        {/* <footer className="mt-10 border-t border-white/10 pt-8 text-sm text-white/60">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Farmiaan. All rights reserved.</p>
            <p className="text-white/50">Farmiaan — স্বাদে ঐতিহ্যে</p>
          </div>
        </footer> */}
      </div>
    </div>
  );
}
