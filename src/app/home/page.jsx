import React from "react";
import Hero from "../components/hero";
import BestSellingCategories from "../components/best-selling";
import OccasionGift from "../components/occasion-gift";
import BulkGifting from "../components/bulk-gifting";
import BlogPost from "../components/blogs-post";
import GiftShop from "../components/gift-shop";

function Home() {
  return (
    <div>
      <Hero />
      <BestSellingCategories />
      <OccasionGift />
      <BulkGifting />
      <BlogPost />
      <GiftShop />
    </div>
  );
}

export default Home;
