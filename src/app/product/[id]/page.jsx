"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

const getProductsData = async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const products = await response.json();

    // Transform API data to match our component structure
    return products.map((product) => ({
      id: product.id,
      name: product.title,
      image: product.image,
      originalPrice: Math.round(product.price * 1.4), // Create original price 40% higher
      salePrice: Math.round(product.price),
      category: product.category,
      inStock: true,
      isBestSeller: product.rating.rate >= 4.0,
      description: product.description,
      rating: product.rating,
    }));
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

function ProductCard({ product }) {
  return (
    <Link href={`/product/${product.id}`}>
      <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="aspect-square overflow-hidden">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg font-semibold text-gray-900">
              ₹ {product.salePrice}
            </span>
            <span className="text-sm text-gray-500 line-through">
              ₹ {product.originalPrice}
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full text-sm font-medium w-fit transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                // Add to cart functionality
              }}
            >
              ADD CART
            </Button>
            <Button
              className="flex-1 bg-red-500 hover:bg-red-600 text-white"
              onClick={(e) => {
                e.preventDefault();
                // Buy now functionality
              }}
            >
              BUY NOW
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function FilterSelect({ placeholder, options, value, onValueChange }) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full md:w-auto min-w-[160px] bg-white border-gray-200">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option, index) => (
          <SelectItem
            key={index}
            value={option.toLowerCase().replace(/\s+/g, "-")}
          >
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const filterProducts = (products, filters) => {
  return products.filter((product) => {
    // Category filter - using API categories
    if (filters.category !== "all-categories") {
      const filterCategory = filters.category.replace("-", " ");
      if (
        filterCategory !== "all categories" &&
        product.category !== filterCategory
      ) {
        return false;
      }
    }

    // Price filter
    if (filters.priceRange !== "all-prices") {
      if (filters.priceRange === "under-₹300" && product.salePrice >= 300)
        return false;
      if (
        filters.priceRange === "₹300-₹500" &&
        (product.salePrice < 300 || product.salePrice > 500)
      )
        return false;
      if (filters.priceRange === "above-₹500" && product.salePrice <= 500)
        return false;
    }

    // Best seller filter
    if (filters.bestSeller === "best-sellers" && !product.isBestSeller)
      return false;

    // Stock filter
    if (filters.stockStatus === "in-stock" && !product.inStock) return false;
    if (filters.stockStatus === "out-of-stock" && product.inStock) return false;

    return true;
  });
};

export default function CategoriesPage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    category: "all-categories",
    priceRange: "all-prices",
    bestSeller: "all-products",
    stockStatus: "all-items",
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProductsData();
        setProducts(data);
        setFilteredProducts(data);

        const uniqueCategories = [
          ...new Set(data.map((product) => product.category)),
        ];
        setCategories([
          "All Categories",
          ...uniqueCategories.map((cat) =>
            cat
              .split(" ")
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" ")
          ),
        ]);
      } catch (err) {
        setError("Failed to load products");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = filterProducts(products, filters);
    setFilteredProducts(filtered);
  }, [products, filters]);

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button
            onClick={() => window.location.reload()}
            className="bg-red-500 hover:bg-red-600"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            All Categories
          </h1>
          <p className="text-gray-600 text-lg">
            Discover the perfect gift for every occasion
          </p>
        </div>

        {/* Filter Section */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <FilterSelect
            placeholder="All Categories"
            options={categories}
            value={filters.category}
            onValueChange={(value) => handleFilterChange("category", value)}
          />
          <FilterSelect
            placeholder="Price"
            options={["All Prices", "Under ₹300", "₹300-₹500", "Above ₹500"]}
            value={filters.priceRange}
            onValueChange={(value) => handleFilterChange("priceRange", value)}
          />
          <FilterSelect
            placeholder="Best Seller"
            options={[
              "All Products",
              "Best Sellers",
              "New Arrivals",
              "Featured",
            ]}
            value={filters.bestSeller}
            onValueChange={(value) => handleFilterChange("bestSeller", value)}
          />
          <FilterSelect
            placeholder="In Stock"
            options={["All Items", "In Stock", "Out of Stock", "Limited Stock"]}
            value={filters.stockStatus}
            onValueChange={(value) => handleFilterChange("stockStatus", value)}
          />
        </div>

        <div className="mb-4">
          <p className="text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              No products found matching your filters
            </p>
            <Button
              onClick={() =>
                setFilters({
                  category: "all-categories",
                  priceRange: "all-prices",
                  bestSeller: "all-products",
                  stockStatus: "all-items",
                })
              }
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Load More Button */}
        {filteredProducts.length > 0 && (
          <div className="flex justify-center">
            <Button
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 text-lg"
              size="lg"
            >
              LOAD MORE
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
