"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  "Rakhi",
  "Birthday",
  "Anniversary",
  "Husband",
  "Wife",
  "Children",
  "GirlFriend",
];

const products = [
  {
    id: 1,
    name: "Secret Photo Rakhi",
    image: "/rakhi/image-1.png",
    originalPrice: 499,
    salePrice: 349,
  },
  {
    id: 2,
    name: "Wealth Stone Rakhi",
    image: "/rakhi/image-2.png",
    originalPrice: 499,
    salePrice: 349,
  },
  {
    id: 3,
    name: "Om Suraksha Kavach Rakhi",
    image: "/rakhi/image-3.png",
    originalPrice: 499,
    salePrice: 349,
  },
  {
    id: 4,
    name: "Hanuman Chalisa Rakhi",
    image: "/rakhi/image-4.png",
    originalPrice: 499,
    salePrice: 349,
  },
  {
    id: 5,
    name: "Secret Photo Rakhi",
    image: "/rakhi/image-5.png",
    originalPrice: 499,
    salePrice: 349,
  },
  {
    id: 6,
    name: "Wealth Stone Rakhi",
    image: "/rakhi/image-6.png",
    originalPrice: 499,
    salePrice: 349,
  },
  {
    id: 7,
    name: "Om Suraksha Kavach Rakhi",
    image: "/rakhi/image-7.png",
    originalPrice: 499,
    salePrice: 349,
  },
  {
    id: 8,
    name: "Hanuman Chalisa Rakhi",
    image: "/rakhi/image-8.png",
    originalPrice: 499,
    salePrice: 349,
  },
];

export default function BestSellingCategories() {
  const [activeCategory, setActiveCategory] = useState("Rakhi");

  return (
    <section className="w-full max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Best Selling Categories
        </h2>
        <p className="text-muted-foreground text-lg">
          Discover the perfect gift for every occasion
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-8">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
              activeCategory === category
                ? "bg-red-500 hover:bg-red-600 text-white border-red-500"
                : "bg-white hover:bg-gray-50 text-gray-700 border-gray-300"
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {products.map((product) => (
          <Card
            key={product.id}
            className="overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-3 text-sm">
                {product.name}
              </h3>

              {/* Price */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg font-bold text-foreground">
                  ₹ {product.salePrice}
                </span>
                <span className="text-sm text-muted-foreground line-through">
                  ₹ {product.originalPrice}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-red-500 border-red-200 hover:bg-red-50 hover:border-red-300 text-xs font-medium bg-transparent"
                >
                  ADD CART
                </Button>
                <Button
                  size="sm"
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white text-xs font-medium"
                >
                  BUY NOW
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <Button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-medium">
          VIEW ALL
        </Button>
      </div>
    </section>
  );
}
