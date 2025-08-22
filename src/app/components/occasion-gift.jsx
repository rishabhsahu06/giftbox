import React from "react";

const occasions = [
  {
    id: "birthday",
    title: "Birthday",
    image: "/occasion/birthday.png",
    href: "/occasions/birthday",
  },
  {
    id: "wedding",
    title: "Wedding",
    image: "/occasion/wedding.png",
    href: "/occasions/wedding",
  },
  {
    id: "home-decor",
    title: "Home Decor",
    image: "/occasion/home-decor.png",
    href: "/occasions/home-decor",
  },
  {
    id: "anniversary",
    title: "Anniversary",
    image: "/occasion/anniversary.png",
    href: "/occasions/anniversary",
  },
];

export default function OccasionGift() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Gifts by Occasion
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the perfect gift for every occasion
          </p>
        </div>

        {/* Desktop Layout - 3 Column Grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-12">
          {/* Left Column - Birthday (Full Height) */}
          <div className="col-span-1">
            <a href={occasions[0].href} className="group block">
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-[1.02] h-[600px]">
                <img
                  src={occasions[0].image}
                  alt={occasions[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-3xl font-bold text-white drop-shadow-lg">
                    {occasions[0].title}
                  </h3>
                </div>
              </div>
            </a>
          </div>

          {/* Middle Column - Wedding & Home Decor (Stacked) */}
          <div className="col-span-1 flex flex-col gap-6">
            {/* Wedding */}
            <a href={occasions[1].href} className="group block flex-1">
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-[1.02] h-[285px]">
                <img
                  src={occasions[1].image}
                  alt={occasions[1].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                    {occasions[1].title}
                  </h3>
                </div>
              </div>
            </a>

            {/* Home Decor */}
            <a href={occasions[2].href} className="group block flex-1">
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-[1.02] h-[285px]">
                <img
                  src={occasions[2].image}
                  alt={occasions[2].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                    {occasions[2].title}
                  </h3>
                </div>
              </div>
            </a>
          </div>

          {/* Right Column - Anniversary (Full Height) */}
          <div className="col-span-1">
            <a href={occasions[3].href} className="group block">
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-[1.02] h-[600px]">
                <img
                  src={occasions[3].image}
                  alt={occasions[3].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-3xl font-bold text-white drop-shadow-lg">
                    {occasions[3].title}
                  </h3>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Tablet Layout - 2x2 Grid */}
        <div className="hidden md:grid lg:hidden md:grid-cols-2 gap-6 mb-12">
          {occasions.map((occasion) => (
            <a key={occasion.id} href={occasion.href} className="group block">
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-[1.02] h-[300px]">
                <img
                  src={occasion.image}
                  alt={occasion.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                    {occasion.title}
                  </h3>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile Layout - Single Column */}
        <div className="grid md:hidden grid-cols-1 gap-6 mb-12">
          {occasions.map((occasion) => (
            <a key={occasion.id} href={occasion.href} className="group block">
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-[1.02] h-[250px]">
                <img
                  src={occasion.image}
                  alt={occasion.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white drop-shadow-lg">
                    {occasion.title}
                  </h3>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="bg-red-400 hover:bg-red-500 text-white px-8 py-3 text-base font-medium rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl">
            VIEW ALL
          </button>
        </div>
      </div>
    </div>
  );
}
