"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronDown } from "lucide-react";

export default function ProductListing() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleProducts, setVisibleProducts] = useState(8);

  const [dropdowns, setDropdowns] = useState({
    categories: false,
    price: false,
    bestSeller: false,
    inStock: false,
  });

  const [filters, setFilters] = useState({
    category: "all",
    priceRange: "all",
    sortBy: "default",
    stockStatus: "all",
  });

  const [categories, setCategories] = useState([]);
  const dropdownRefs = useRef({});

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, filters]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      Object.keys(dropdownRefs.current).forEach((key) => {
        if (
          dropdownRefs.current[key] &&
          !dropdownRefs.current[key].contains(event.target)
        ) {
          setDropdowns((prev) => ({ ...prev, [key]: false }));
        }
      });
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      setProducts(data);
      setFilteredProducts(data);

      const uniqueCategories = [
        ...new Set(data.map((product) => product.category)),
      ];
      setCategories(uniqueCategories);

      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    // Category filter
    if (filters.category !== "all") {
      filtered = filtered.filter(
        (product) => product.category === filters.category
      );
    }

    // Price filter
    if (filters.priceRange !== "all") {
      const price = (product) => Math.floor(product.price * 25);
      switch (filters.priceRange) {
        case "under-500":
          filtered = filtered.filter((product) => price(product) < 500);
          break;
        case "500-1000":
          filtered = filtered.filter(
            (product) => price(product) >= 500 && price(product) <= 1000
          );
          break;
        case "1000-2000":
          filtered = filtered.filter(
            (product) => price(product) >= 1000 && price(product) <= 2000
          );
          break;
        case "above-2000":
          filtered = filtered.filter((product) => price(product) > 2000);
          break;
      }
    }

    // Sort by
    if (filters.sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === "rating") {
      filtered.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }

    setFilteredProducts(filtered);
    setVisibleProducts(8); // Reset visible products when filters change
  };

  const toggleDropdown = (dropdownName) => {
    setDropdowns((prev) => ({
      ...prev,
      [dropdownName]: !prev[dropdownName],
      // Close other dropdowns
      ...Object.keys(prev).reduce((acc, key) => {
        if (key !== dropdownName) acc[key] = false;
        return acc;
      }, {}),
    }));
  };

  const updateFilter = (filterType, value) => {
    setFilters((prev) => ({ ...prev, [filterType]: value }));
    setDropdowns((prev) => ({ ...prev, [filterType]: false }));
  };

  const loadMore = () => {
    setVisibleProducts((prev) => prev + 8);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            All Categories
          </h1>
          <p className="text-gray-600">
            Discover the perfect gift for every occasion
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div
            className="relative"
            ref={(el) => (dropdownRefs.current.categories = el)}
          >
            <Button
              variant="outline"
              className="flex items-center gap-2 px-6 py-3 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              onClick={() => toggleDropdown("categories")}
            >
              {filters.category === "all"
                ? "All Categories"
                : categories.find((cat) => cat === filters.category) ||
                  "All Categories"}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  dropdowns.categories ? "rotate-180" : ""
                }`}
              />
            </Button>
            {dropdowns.categories && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <div className="py-1">
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("category", "all")}
                  >
                    All Categories
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 capitalize"
                      onClick={() => updateFilter("category", category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            ref={(el) => (dropdownRefs.current.price = el)}
          >
            <Button
              variant="outline"
              className="flex items-center gap-2 px-6 py-3 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              onClick={() => toggleDropdown("price")}
            >
              Price
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  dropdowns.price ? "rotate-180" : ""
                }`}
              />
            </Button>
            {dropdowns.price && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <div className="py-1">
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("priceRange", "all")}
                  >
                    All Prices
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("priceRange", "under-500")}
                  >
                    Under ₹500
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("priceRange", "500-1000")}
                  >
                    ₹500 - ₹1000
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("priceRange", "1000-2000")}
                  >
                    ₹1000 - ₹2000
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("priceRange", "above-2000")}
                  >
                    Above ₹2000
                  </button>
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            ref={(el) => (dropdownRefs.current.bestSeller = el)}
          >
            <Button
              variant="outline"
              className="flex items-center gap-2 px-6 py-3 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              onClick={() => toggleDropdown("bestSeller")}
            >
              Best Seller
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  dropdowns.bestSeller ? "rotate-180" : ""
                }`}
              />
            </Button>
            {dropdowns.bestSeller && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <div className="py-1">
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("sortBy", "default")}
                  >
                    Default
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("sortBy", "rating")}
                  >
                    Highest Rated
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("sortBy", "price-low")}
                  >
                    Price: Low to High
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("sortBy", "price-high")}
                  >
                    Price: High to Low
                  </button>
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            ref={(el) => (dropdownRefs.current.inStock = el)}
          >
            <Button
              variant="outline"
              className="flex items-center gap-2 px-6 py-3 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              onClick={() => toggleDropdown("inStock")}
            >
              In Stock
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  dropdowns.inStock ? "rotate-180" : ""
                }`}
              />
            </Button>
            {dropdowns.inStock && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <div className="py-1">
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("stockStatus", "all")}
                  >
                    All Items
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("stockStatus", "in-stock")}
                  >
                    In Stock Only
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    onClick={() => updateFilter("stockStatus", "limited")}
                  >
                    Limited Stock
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {filteredProducts.slice(0, visibleProducts).map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() =>
                  (window.location.href = `/product/${product.id}`)
                }
                className="w-full text-left"
              >
                <div className="aspect-square relative overflow-hidden bg-gray-50">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-full object-contain p-4"
                  />
                </div>
              </button>
              <div className="p-4">
                <button
                  onClick={() =>
                    (window.location.href = `/product/${product.id}`)
                  }
                  className="w-full text-left"
                >
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem] hover:text-red-600 transition-colors">
                    {product.title}
                  </h3>
                </button>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold text-gray-900">
                    ₹{Math.floor(product.price * 25)}
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    ₹{Math.floor(product.price * 35)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      const cartItems = JSON.parse(
                        localStorage.getItem("cart") || "[]"
                      );
                      const existingItem = cartItems.find(
                        (item) => item.id === product.id
                      );

                      if (existingItem) {
                        existingItem.quantity += 1;
                      } else {
                        cartItems.push({
                          id: product.id,
                          title: product.title,
                          price: Math.floor(product.price * 25),
                          image: product.image,
                          quantity: 1,
                        });
                      }

                      localStorage.setItem("cart", JSON.stringify(cartItems));
                      alert("Product added to cart!");
                    }}
                    variant="outline"
                    className="flex-1 border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
                  >
                    ADD CART
                  </Button>
                  <Button
                    onClick={() =>
                      (window.location.href = `/product/${product.id}`)
                    }
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white"
                  >
                    BUY NOW
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        {visibleProducts < filteredProducts.length && (
          <div className="flex justify-center">
            <Button
              onClick={loadMore}
              className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-medium"
            >
              LOAD MORE
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
