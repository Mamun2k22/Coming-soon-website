import React from "react";

export default function ComingSoonFarmiaan() {
  const whatsappNumber = "+356 7716 7770";
  const whatsappLink = "https://wa.me/35677167770";

  const services = [
    {
      title: "Skilled & Unskilled Recruitment",
      desc: "বাংলাদেশসহ বিভিন্ন দেশ থেকে দক্ষ ও অদক্ষ কর্মী সংগ্রহ ও প্রাথমিক যাচাই-বাছাই।",
    },
    {
      title: "Overseas Job Placement",
      desc: "ইউরোপ, মধ্যপ্রাচ্য ও অন্যান্য আন্তর্জাতিক শ্রমবাজারে কর্মসংস্থানের সুযোগ তৈরি।",
    },
    {
      title: "Documentation Support",
      desc: "প্রয়োজনীয় কাগজপত্র, প্রসেসিং ও গাইডলাইন—সুশৃঙ্খলভাবে সহায়তা।",
    },
    {
      title: "Employer Partnership",
      desc: "বিদেশি নিয়োগদাতা প্রতিষ্ঠানের চাহিদা অনুযায়ী উপযুক্ত প্রার্থী শর্টলিস্ট ও সমন্বয়।",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute top-48 -right-40 h-[28rem] w-[28rem] rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
              <span className="text-lg font-semibold tracking-tight">AG</span>
            </div>
            <div>
              <p className="text-base font-semibold leading-tight">Arshi Global</p>
              <p className="text-xs text-slate-300/80">Human Resources Export & Recruitment</p>
            </div>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm shadow-emerald-500/20 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            aria-label="WhatsApp contact"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-slate-950/80" />
            WhatsApp
          </a>
        </div>
      </header>

      {/* Main */}
      <main className="relative mx-auto max-w-6xl px-4 pb-16 pt-10">
        {/* Hero */}
        <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200 ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Under Deployment • Coming Soon
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              We’re building something{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
                strong & reliable
              </span>
              .
            </h1>

            <p className="text-base leading-relaxed text-slate-200/90">
              আমাদের ওয়েবসাইট বর্তমানে ডেভেলপমেন্ট/ডিপ্লয়মেন্ট পর্যায়ে আছে। খুব শিগগিরই
              সম্পূর্ণ সেবাসমূহসহ লাইভ হবে।
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                Contact on WhatsApp ({whatsappNumber})
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-xl bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 ring-1 ring-white/10 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              >
                View Services
              </a>
            </div>

            {/* Quick info cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              <InfoCard label="Coverage" value="Europe • Middle East • Global" />
              <InfoCard label="Focus" value="Trusted workforce export" />
              <InfoCard label="Support" value="Guidance & documentation" />
            </div>
          </div>

          {/* Right panel */}
          <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-300">Status</p>
                <p className="text-xl font-semibold">Deployment in progress</p>
              </div>
              <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200 ring-1 ring-amber-300/20">
                Coming Soon
              </span>
            </div>

            <div className="mt-6 space-y-4">
              <ProgressRow label="UI / Frontend" value="85%" />
              <ProgressRow label="Content & Services" value="70%" />
              <ProgressRow label="Deployment & SEO" value="55%" />
            </div>

            <div className="mt-6 rounded-xl bg-slate-950/40 p-4 ring-1 ring-white/10">
              <p className="text-xs font-semibold text-slate-300">Direct Contact</p>
              <p className="mt-1 text-sm text-slate-200">
                WhatsApp:{" "}
                <a className="font-semibold text-emerald-300 hover:text-emerald-200" href={whatsappLink} target="_blank" rel="noreferrer">
                  {whatsappNumber}
                </a>
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Quick response for employer inquiries & candidate guidance.
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="mt-16 rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
          <h2 className="text-2xl font-bold">About Arshi Global</h2>
          <p className="mt-4 leading-relaxed text-slate-200/90">
            একটি বিশ্বস্ত মানবসম্পদ রপ্তানি প্রতিষ্ঠান, যা বাংলাদেশসহ বিভিন্ন দেশ থেকে দক্ষ ও অদক্ষ
            কর্মীদের ইউরোপ, মধ্যপ্রাচ্য এবং অন্যান্য আন্তর্জাতিক শ্রমবাজারে কর্মসংস্থানের সুযোগ করে দেয়।
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Feature title="Trust & Transparency" desc="পরিষ্কার প্রক্রিয়া, সঠিক গাইডলাইন এবং নির্ভরযোগ্য যোগাযোগ।" />
            <Feature title="Right Candidate Match" desc="নিয়োগদাতার চাহিদা অনুযায়ী উপযুক্ত প্রার্থী নির্বাচন।" />
            <Feature title="End-to-End Support" desc="প্রসেসিং থেকে ডকুমেন্টেশন—সবখানে সহায়তা।" />
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Our Services</h2>
              <p className="mt-2 text-slate-200/80">
                Overseas recruitment ও workforce export-এর জন্য মূল সেবাসমূহ
              </p>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 sm:inline-block"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 hover:bg-white/[0.07] transition"
              >
                <p className="text-base font-semibold">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200/85">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="mt-16 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-emerald-500/10 p-8 ring-1 ring-white/10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold">Need workforce or job guidance?</h3>
              <p className="mt-2 text-slate-200/85">
                WhatsApp এ মেসেজ দিন—আমরা দ্রুত রিপ্লাই দেব।
              </p>
            </div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-100"
            >
              WhatsApp: {whatsappNumber}
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Arshi Global. All rights reserved.</p>
            <p className="text-slate-400/90">arshiglobal.com • Under Deployment</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <p className="text-xs text-slate-300">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-100">{value}</p>
    </div>
  );
}

function Feature({ title, desc }) {
  return (
    <div className="rounded-2xl bg-slate-950/40 p-5 ring-1 ring-white/10">
      <p className="text-sm font-semibold">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-200/85">{desc}</p>
    </div>
  );
}

function ProgressRow({ label, value }) {
  const pct = parseInt(value.replace("%", ""), 10);
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-200/90">{label}</span>
        <span className="text-slate-300">{value}</span>
      </div>
      <div className="mt-2 h-2 w-full rounded-full bg-white/10">
        <div
          className="h-2 rounded-full bg-white/60"
          style={{ width: `${Math.max(0, Math.min(100, pct))}%` }}
        />
      </div>
    </div>
  );
}
