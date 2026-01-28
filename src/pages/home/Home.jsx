import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSection from "./sections/heroSection/HeroSection";
import PopularProduct from "./sections/popularProducts/PopularProducts";
import ProductCategory from "./sections/productCategory/ProductCategory";
import OurGallery from "../../components/OurGallery";
import ComingSoonFarmiaan from "../../components/ComingSoon";

const Home = () => {
  return (
    <div className="">
      <Helmet>
        <title>Farmiaan</title>
        <meta name="description" content="M.M trading Center" />
        <meta
          name="keywords"
          content="Bholamart, online store, best deals, top products, daily bestsellers, shop Bholamart, popular categories"
        />
        <link rel="canonical" href="https://www.mmtrading.com/" />
      </Helmet>
      {/* Main Title */}
      <h1 className=" hidden text-lg md:text-3xl font-bold text-center mt-4 text-blue-500">
        Farmiaan - Your Trusted Grocery Online Store
      </h1>
      <ComingSoonFarmiaan />
   
    </div>
  );
};

export default Home;
