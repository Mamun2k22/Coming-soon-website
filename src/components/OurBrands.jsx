import React from "react";

const brandsData = [
  {
    imageSrc:
      "https://upload.wikimedia.org/wikipedia/commons/5/50/Philips_AVENT_logo.svg",
    lightImageSrc: "https://i.ibb.co.com/svvZgWHt/Farmiaan.gif",
    altText: "Philips Avent",
    link: "#",
  },
  {
    imageSrc:
      "https://www.momeasy.com/uploads/images/62b190805b01059206302203bf5c2ffb.png",
    lightImageSrc:
      "https://cdn.tailgrids.com/assets/images/marketing/brands/lineIcons-white.svg",
    altText: "Momeasy",
    link: "#",
  },
  {
    imageSrc:
      "https://meemee.in/cdn/shop/t/10/assets/meemee_footer_logo.png?v=131453394243559946031737530262",
    lightImageSrc:
      "https://cdn.tailgrids.com/assets/images/marketing/brands/uideck-white.svg",
    altText: "Mee mee",
    link: "#",
  },

  {
    imageSrc:
      "https://i.ibb.co.com/jpFVzty/541737947-122143740854739157-2354997669329521793-n.jpg",
    lightImageSrc:
      "https://cdn.tailgrids.com/assets/images/marketing/brands/ayroui-white.svg",
    altText: "Farmiaan",
    link: "#",
  },
];

export default function Brand1() {
  return (
    <section
      className="relative overflow-hidden 
                 bg-gradient-to-br from-emerald-50 via-white to-teal-50 
                 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 
                 py-16 lg:py-[70px] border-t border-b border-emerald-400/50"
    >
      {/* Top wave with orange→yellow gradient */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg
          className="relative block h-8 md:h-14"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f97316" /> {/* orange-500 */}
              <stop offset="100%" stopColor="#facc15" /> {/* yellow-400 */}
            </linearGradient>
          </defs>
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86C638.08,0,694.09,1.29,751.2,19.3c60.77,19.2,113.48,51.43,172,72.87,86,32.4,175.06,43.24,276.8,36.84V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="url(#waveGradient)"
          />
        </svg>
      </div>

      {/* Pattern background */}
      <div
        className="absolute inset-0 z-0 opacity-20 dark:opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.08) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Bottom wave with orange→yellow gradient */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block h-10 sm:h-14 md:h-16"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <defs>
            <linearGradient
              id="bottomWaveGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#f97316" /> {/* orange-500 */}
              <stop offset="100%" stopColor="#facc15" /> {/* yellow-400 */}
            </linearGradient>
          </defs>
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86C638.08,0,694.09,1.29,751.2,19.3c60.77,19.2,113.48,51.43,172,72.87,86,32.4,175.06,43.24,276.8,36.84V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="url(#bottomWaveGradient)"
          />
        </svg>
      </div>

      {/* Header */}
      <div className="text-center mb-6 sm:mb-7">
        <p className="text-xs tracking-widest uppercase text-slate-600 dark:text-slate-400">
          Trusted by leading brands
        </p>
        <h2 className="mt-1 text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-white">
          The brands we are selling
        </h2>
      </div>

      {/* Logos */}
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 -mt-1">
        {brandsData.map((brand, i) => (
          <SingleImage key={i} brand={brand} />
        ))}
      </div>
    </section>
  );
}

const SingleImage = ({ brand }) => {
  const { link = "#", imageSrc, lightImageSrc, altText } = brand || {};
  return (
    <a
      href={link}
      title={altText}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-[150px] items-center justify-center transition-transform hover:-translate-y-0.5"
    >
      {/* Light mode */}
      <img
        src={imageSrc}
        alt={altText}
        loading="lazy"
        className="h-24 w-full object-contain dark:hidden opacity-80 hover:opacity-100 transition"
      />
      {/* Dark mode */}
      <img
        src={lightImageSrc || imageSrc}
        alt={altText}
        loading="lazy"
        className="hidden h-14 w-full object-contain dark:block opacity-80 hover:opacity-100 transition"
      />
    </a>
  );
};
