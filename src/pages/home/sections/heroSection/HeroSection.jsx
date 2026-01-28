import React, { useEffect, useMemo, useState, Suspense } from "react";
import axios from "axios";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "./HeroSection.css";

// ✅ lazy import => initial bundle ছোট হবে
const Slider = React.lazy(() => import("react-slick"));

function HeroSection() {
  const [banners, setBanners] = useState(() => {
    // ✅ cached banners instantly show
    try {
      const cached = localStorage.getItem("banners_cache_v1");
      const parsed = cached ? JSON.parse(cached) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(() => banners.length === 0);

  const NextArrow = ({ onClick }) => (
    <div className="arrow next hidden md:block" onClick={onClick}>
      &#10095;
    </div>
  );

  const PrevArrow = ({ onClick }) => (
    <div className="arrow prev hidden md:block" onClick={onClick}>
      &#10094;
    </div>
  );

  const settings = useMemo(
    () => ({
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      fade: true,
      lazyLoad: "ondemand", // ✅ slick internal lazy load
      nextArrow: <NextArrow />,
      prevArrow: <PrevArrow />,
    }),
    []
  );

  useEffect(() => {
    let mounted = true;

    const pickBannerArray = (payload) => {
      // ✅ support: array | {data: []} | {banners: []} | {success, data: []}
      if (Array.isArray(payload)) return payload;
      if (Array.isArray(payload?.data)) return payload.data;
      if (Array.isArray(payload?.banners)) return payload.banners;
      if (Array.isArray(payload?.result)) return payload.result;
      return [];
    };

    const fetchBanners = async () => {
      try {
        const base = import.meta.env.VITE_APP_SERVER_URL;
        const url = `${base}api/banners`;

        const res = await axios.get(url, { timeout: 8000 });
        const bannerList = pickBannerArray(res.data);

        if (!mounted) return;

        setBanners(bannerList);
        localStorage.setItem("banners_cache_v1", JSON.stringify(bannerList));
      } catch (error) {
        console.error("Error fetching banners:", error);
        if (mounted) setBanners((prev) => (Array.isArray(prev) ? prev : []));
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchBanners();

    return () => {
      mounted = false;
    };
  }, []);

  const showSkeleton = loading && banners.length === 0;

  return (
    <div className="slider-container py-2 md:py-[30px] px-3 md:px-[45px]">
      {showSkeleton ? (
        <div className="rounded-[10px] md:rounded-[14px] h-[30vh] md:h-[40vh] w-full animate-pulse bg-gray-200" />
      ) : (
        <Suspense
          fallback={
            <div className="rounded md:rounded-[14px] h-[30vh] md:h-[40vh] w-full animate-pulse bg-gray-200" />
          }
        >
          {Array.isArray(banners) && banners.length > 0 ? (
            <Slider {...settings}>
              {banners.map((banner, index) => (
                <div
                  key={banner?._id || index}
                  className="rounded-[10px] md:rounded-[14px] overflow-hidden relative"
                >
                  <img
                    className="h-[30vh] md:h-[40vh] lg:h-full object-cover w-full"
                    src={`${import.meta.env.VITE_APP_SERVER_URL}${banner?.imageUrl || ""}`}
                    alt={banner?.title || `Banner ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                  />

                  {banner?.title && (
                    <div className="absolute bottom-4 left-4 text-white text-lg font-bold bg-black bg-opacity-50 px-3 py-1 rounded">
                      {banner.title}
                    </div>
                  )}
                </div>
              ))}
            </Slider>
          ) : (
            <p className="text-center text-gray-500">No banners found.</p>
          )}
        </Suspense>
      )}
    </div>
  );
}

export default HeroSection;
