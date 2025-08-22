"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const cardData = [
  {
    id: 1,
    title: "Make Anniversary",
    subtitle: "Unforgettable",
    buttonText: "Order Now",
    backgroundColor: "bg-pink-200",
    textColor: "text-gray-800",
    image: "/hero/anniversary.png",
  },
  {
    id: 2,
    title: "Jai Kanhaiya",
    subtitle: "Lal",
    buttonText: "Order Now",
    backgroundColor: "bg-yellow-100",
    textColor: "text-gray-800",
    image: "/hero/janmashtmi.png",
  },
  {
    id: 3,
    title: "Happy",
    subtitle: "Independence",
    buttonText: "Order Now",
    backgroundColor: "bg-gray-100",
    textColor: "text-gray-800",
    image: "/hero/independence-day.png",
  },
  {
    id: 4,
    title: "Special",
    subtitle: "Celebration",
    buttonText: "Order Now",
    backgroundColor: "bg-blue-100",
    textColor: "text-gray-800",
    image: "/hero/birthday.png",
  },
];

// Skeleton component for loading state
const CardSkeleton = () => (
  <div className="bg-gray-200 rounded-2xl p-6 h-48 flex relative overflow-hidden animate-pulse">
    {/* Content Skeleton - Left Side */}
    <div className="flex flex-col justify-between h-full flex-1 pr-6">
      <div className="space-y-3">
        <div className="h-5 bg-gray-300 rounded w-3/4"></div>
        <div className="h-5 bg-gray-300 rounded w-2/3"></div>
        <div className="h-4 bg-gray-300 rounded w-full mt-2"></div>
        <div className="h-4 bg-gray-300 rounded w-4/5"></div>
      </div>
      <div className="h-8 bg-gray-300 rounded-full w-24"></div>
    </div>

    {/* Image Skeleton - Right Side */}
    <div className="relative w-44 h-full flex items-center justify-center">
      <div className="w-36 h-36 bg-gray-300 rounded-lg"></div>
    </div>
  </div>
);

// Swiper Skeleton component
const SwiperSkeleton = () => (
  <div className="w-full">
    {/* Desktop view */}
    <div className="hidden lg:grid lg:grid-cols-3 gap-8">
      {[...Array(3)].map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>

    {/* Tablet view */}
    <div className="hidden md:grid md:grid-cols-2 lg:hidden gap-6">
      {[...Array(2)].map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>

    {/* Mobile view */}
    <div className="grid grid-cols-1 md:hidden gap-4">
      <CardSkeleton />
    </div>

    {/* Pagination dots skeleton */}
    <div className="flex justify-center mt-8 space-x-2">
      {[...Array(4)].map((_, index) => (
        <div
          key={index}
          className="w-2 h-2 bg-gray-300 rounded-full animate-pulse"
        ></div>
      ))}
    </div>
  </div>
);

// Individual card component with optimized image loading
const HeroCard = ({ card, priority = false }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`${card.backgroundColor} rounded-2xl p-6 h-48 flex relative overflow-hidden`}
    >
      {/* Content Container - Left Side */}
      <div className="flex flex-col justify-between h-full z-10 flex-1 pr-6">
        {/* Text Content */}
        <div className="space-y-1">
          <h3
            className={`text-lg font-semibold ${card.textColor} leading-tight`}
          >
            {card.title}
          </h3>
          <h4
            className={`text-lg font-semibold ${card.textColor} leading-tight`}
          >
            {card.subtitle}
          </h4>
          <p
            className={`text-sm ${card.textColor} opacity-80 mt-2 line-clamp-2`}
          >
            Surprise them with extra special gifts
          </p>
        </div>

        {/* Button */}
        <Button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full text-sm font-medium w-fit transition-colors duration-200">
          {card.buttonText}
        </Button>
      </div>

      {/* Image Container - Right Side */}
      <div className="relative w-44 h-full flex items-center justify-center overflow-hidden">
        {!imageError && (
          <>
            {/* Loading skeleton for image */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-white/30 rounded-lg animate-pulse flex items-center justify-center">
                <div className="w-24 h-24 bg-white/50 rounded"></div>
              </div>
            )}

            <Image
              src={card.image}
              alt={`${card.title} ${card.subtitle}`}
              width={160}
              height={160}
              className={`object-cover w-full h-full rounded-lg transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              priority={priority}
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageError(true);
                setImageLoaded(false);
              }}
            />
          </>
        )}

        {/* Fallback placeholder */}
        {imageError && (
          <div className="w-full h-32 bg-white/20 rounded-lg flex items-center justify-center text-xs text-gray-600 text-center">
            <div>
              <div className="w-12 h-12 bg-white/40 rounded mb-1 mx-auto"></div>
              <span className="text-[10px]">
                Image
                <br />
                Not Found
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function Hero() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    // Simulate data fetching with API call
    const fetchData = async () => {
      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // In real implementation, this would be an API call:
        // const response = await fetch('/api/hero-cards');
        // const data = await response.json();

        setData(cardData);
      } catch (error) {
        console.error("Error fetching hero data:", error);
        // Fallback to default data on error
        setData(cardData);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <section className="mt-8">
        <div className="w-full py-8 px-4 sm:px-6 lg:px-8">
          <SwiperSkeleton />
        </div>
      </section>
    );
  }

  // If no data is available after loading
  if (!data || data.length === 0) {
    return (
      <section className="mt-8">
        <div className="w-full py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <p className="text-gray-500">
              No hero cards available at the moment.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-8">
      <div className="w-full py-8 px-4 sm:px-6 lg:px-8">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={16}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          lazy={true}
          preloadImages={false}
          breakpoints={{
            640: {
              slidesPerView: 1.5,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 2.5,
              spaceBetween: 32,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 32,
            },
          }}
          className="hero-swiper"
        >
          {data.map((card, index) => (
            <SwiperSlide key={card.id}>
              <HeroCard card={card} priority={index === 0} />
            </SwiperSlide>
          ))}
        </Swiper>

        <style jsx global>{`
          .hero-swiper .swiper-button-next,
          .hero-swiper .swiper-button-prev {
            color: #374151;
            background: white;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }

          .hero-swiper .swiper-button-next:hover,
          .hero-swiper .swiper-button-prev:hover {
            transform: scale(1.05);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          }

          .hero-swiper .swiper-button-next:after,
          .hero-swiper .swiper-button-prev:after {
            font-size: 16px;
            font-weight: bold;
          }

          .hero-swiper .swiper-pagination-bullet {
            background: #d1d5db;
            opacity: 1;
            transition: background 0.3s ease;
          }

          .hero-swiper .swiper-pagination-bullet-active {
            background: #ef4444;
          }

          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          @keyframes pulse {
            0%,
            100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }

          .animate-pulse {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }

          @media (max-width: 768px) {
            .hero-swiper .swiper-button-next,
            .hero-swiper .swiper-button-prev {
              display: none;
            }
          }
        `}</style>
      </div>
    </section>
  );
}

export default Hero;
