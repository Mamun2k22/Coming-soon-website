import React from "react";
import LegalLayout from "./LegalLayout";

function InfoCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <p className="text-xs text-white/60">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

export default function ContactUs() {
  return (
    <LegalLayout
      eyebrow="CONTACT"
      title="যোগাযোগ করুন (Contact Us)"
      subtitle="আমাদের পণ্য, অর্ডার, ডেলিভারি বা যেকোনো সহায়তার জন্য নিচের মাধ্যমে যোগাযোগ করুন।"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
          <h2 className="text-xl font-semibold text-white">কাস্টমার সাপোর্ট</h2>
          <p className="mt-3 text-sm leading-7 text-white/70">
            অর্ডার সংক্রান্ত তথ্য, পণ্য বিষয়ক প্রশ্ন অথবা যেকোনো অভিযোগের জন্য আমাদের কাস্টমার সাপোর্ট টিম সর্বদা সহায়তার জন্য প্রস্তুত।
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoCard label="ইমেইল" value="support@arshiglobal.com" />
            <InfoCard label="ফোন" value="+880 9613-755766" />
          </div>

          <div className="mt-4 rounded-2xl border border-emerald-200/15 bg-emerald-400/10 p-5">
            <p className="text-sm font-semibold text-emerald-100">কাজের সময়</p>
            <ul className="mt-2 space-y-1 text-sm text-white/75">
              <li>শনিবার থেকে বৃহস্পতিবার: সকাল ৯:০০টা – বিকাল ৫:০০টা</li>
              <li>শুক্রবার: বন্ধ</li>
            </ul>
          </div>
        </section>

        {/* Optional UI Form (Static) */}
        {/* <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
          <h2 className="text-xl font-semibold text-white">Quick Message</h2>
          <p className="mt-2 text-sm text-white/70">
            (ডিজাইন ডেমো) চাইলে পরে API কানেক্ট করে সাবমিট ফাংশনাল করতে পারো।
          </p>

          <form className="mt-6 space-y-4">
            <div>
              <label className="text-xs text-white/60">নাম</label>
              <input
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/35 focus:border-emerald-200/30"
                placeholder="আপনার নাম"
              />
            </div>

            <div>
              <label className="text-xs text-white/60">মোবাইল</label>
              <input
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/35 focus:border-emerald-200/30"
                placeholder="01XXXXXXXXX"
              />
            </div>

            <div>
              <label className="text-xs text-white/60">মেসেজ</label>
              <textarea
                rows={4}
                className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/35 focus:border-emerald-200/30"
                placeholder="আপনার প্রশ্ন/অর্ডার ডিটেইলস লিখুন..."
              />
            </div>

            <button
              type="button"
              className="w-full rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#07140f] hover:bg-emerald-300"
            >
              Submit
            </button>

            <p className="text-xs text-white/50">
              নোট: এটা স্ট্যাটিক UI। সাবমিট হ্যান্ডলার/ভ্যালিডেশন চাইলে বলো।
            </p>
          </form>
        </section> */}
      </div>
    </LegalLayout>
  );
}
