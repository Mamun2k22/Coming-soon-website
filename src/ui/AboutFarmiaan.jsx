import React from "react";
import LegalLayout from "./LegalLayout";

function Card({ title, desc }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-white/70">{desc}</p>
    </div>
  );
}

export default function AboutFarmiaan() {
  return (
    <LegalLayout
      eyebrow="ABOUT FARMI AAN"
      title="About Farmiaan"
      subtitle={
        <>
          Farmiaan — <span className="text-emerald-200 font-semibold">স্বাদে ঐতিহ্যে</span>
        </>
      }
    >
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
        <div className="space-y-4 text-sm leading-7 text-white/70">
          <p>
            <span className="font-semibold text-white">Farmiaan</span> একটি বিশ্বাসভিত্তিক ফুড ব্র্যান্ড,
            যা দাঁড়িয়ে আছে স্বাদ, খাঁটিত্ব ও ঐতিহ্যের উপর। আমাদের স্লোগান—{" "}
            <span className="text-emerald-200 font-semibold">“স্বাদে ঐতিহ্যে”</span>—এই দর্শনকেই প্রতিনিধিত্ব করে।
          </p>
          <p>
            আমরা বিশ্বাস করি, ভালো খাবার শুধু পেট ভরায় না; এটি পরিবারের জন্য নিয়ে আসে
            নিশ্চিন্ততা ও আস্থার অনুভূতি। তাই Farmiaan–এর প্রতিটি পণ্য তৈরি করা হয়
            ট্রেডিশনাল পদ্ধতিতে, আধুনিক কেমিক্যাল বা কৃত্রিম সংযোজন ছাড়াই।
          </p>
          <p>
            Farmiaan বর্তমানে খাঁটি ঘি, সরিষার তেল, অ্যারোমেটিক চাল, প্রাকৃতিক মধু এবং
            বিভিন্ন ধরনের মসলা সরবরাহ করছে। প্রতিটি পণ্যে আমরা নিশ্চিত করি উৎকৃষ্ট কাঁচামাল,
            বিশুদ্ধ প্রক্রিয়া ও মানসম্মত উৎপাদন।
          </p>
          <p>
            আমাদের লক্ষ্য হলো পুরনো দিনের আসল স্বাদকে বর্তমান প্রজন্মের কাছে ফিরিয়ে আনা—যেখানে রয়েছে
            গ্রামবাংলার পরিচিত গন্ধ ও বিশুদ্ধতার ছোঁয়া। ভবিষ্যতে আরও স্বাস্থ্যসম্মত ও মানসম্মত
            কনজ্যুমার ফুড প্রোডাক্ট যুক্ত করার পরিকল্পনা রয়েছে।
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <Card
            title="খাঁটি উপাদান"
            desc="উৎকৃষ্ট কাঁচামাল নির্বাচন—প্রতিটি পণ্যের ভিত্তি এখানেই।"
          />
          <Card
            title="বিশুদ্ধ প্রক্রিয়া"
            desc="ট্রেডিশনাল মেথড + আধুনিক মাননিয়ন্ত্রণ—কেমিক্যাল ছাড়াই।"
          />
          <Card
            title="পরিবারের জন্য নিশ্চিন্ত খাবার"
            desc="ভালো খাবার মানে আস্থা, নিশ্চিন্ততা ও সুস্থ অভ্যাস।"
          />
        </div>

        <div className="mt-6 rounded-2xl border border-emerald-200/15 bg-emerald-400/10 p-5">
          <p className="text-sm font-semibold text-emerald-100">Farmiaan — স্বাদে ঐতিহ্যে</p>
          <p className="mt-1 text-sm text-white/70">পুরনো দিনের আসল স্বাদ, আজকের পরিবারের জন্য।</p>
        </div>
      </section>
    </LegalLayout>
  );
}
