"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
  MapPin,
} from "lucide-react";

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [descriptionOpen, setDescriptionOpen] = useState(true);
  const [productInfoOpen, setProductInfoOpen] = useState(true);
  const [pincode, setPincode] = useState("480661");

  useEffect(() => {
    fetchProduct();
  }, [params.id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(
        `https://fakestoreapi.com/products/${params.id}`
      );
      const data = await response.json();
      setProduct(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching product:", error);
      setLoading(false);
    }
  };

  const addToCart = () => {
    const cartItems = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cartItems.push({
        id: product.id,
        title: product.title,
        price: Math.floor(product.price * 25),
        image: product.image,
        quantity: quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cartItems));
    alert("Product added to cart!");
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading product...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Product not found</div>
      </div>
    );
  }

  const discountedPrice = Math.floor(product.price * 25);
  const originalPrice = Math.floor(product.price * 35);
  const subtotal = discountedPrice * quantity;

  // Create multiple images for gallery effect
  const productImages = [product.image, product.image, product.image];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <button
            onClick={() => router.push("/")}
            className="hover:text-gray-900"
          >
            All Categories
          </button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900">{product.title}</span>
          <ChevronRight className="w-4 h-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden">
              <img
                src={productImages[selectedImage] || "/placeholder.svg"}
                alt={product.title}
                className="w-full h-full object-contain p-8"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-4">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square w-24 bg-gray-50 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index
                      ? "border-red-500"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-contain p-2"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                {product.title}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-bold text-gray-900">
                  ₹{discountedPrice}
                </span>
                <span className="text-lg text-gray-500 line-through">
                  ₹{originalPrice}
                </span>
                <span className="text-red-500 text-sm font-medium">
                  Only 1 Left
                </span>
              </div>
            </div>

            {/* Description Section */}
            <Card className="border border-gray-200">
              <button
                onClick={() => setDescriptionOpen(!descriptionOpen)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span className="font-semibold text-gray-900">Description</span>
                {descriptionOpen ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>
              {descriptionOpen && (
                <div className="px-4 pb-4">
                  <p className="text-gray-700 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}
            </Card>

            {/* Product Info Section */}
            <Card className="border border-gray-200">
              <button
                onClick={() => setProductInfoOpen(!productInfoOpen)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span className="font-semibold text-gray-900">
                  Product Info
                </span>
                {productInfoOpen ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>
              {productInfoOpen && (
                <div className="px-4 pb-4">
                  <p className="text-gray-700">Category: {product.category}</p>
                </div>
              )}
            </Card>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="font-semibold text-gray-900">
                Quantity : {quantity}
              </span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={increaseQuantity}
                  className="p-2 hover:bg-gray-50"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 border-x border-gray-300">
                  {quantity}
                </span>
                <button
                  onClick={decreaseQuantity}
                  className="p-2 hover:bg-gray-50"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="flex justify-between items-center py-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">%</span>
                </div>
                <p className="text-sm text-gray-600">Hassle Free Refund</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="font-bold text-lg">10 K+</span>
                </div>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">%</span>
                </div>
                <p className="text-sm text-gray-600">
                  An Initiative by Nature's Basket
                </p>
              </div>
            </div>

            {/* Pincode Check */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">
                Check availability at your pincode
              </h3>
              <div className="space-y-2">
                <label className="text-sm text-gray-600">
                  Enter Delivery Pin code:
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 flex-1">
                    <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="flex-1 outline-none"
                      placeholder="Enter pincode"
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Expected Dispatch Date: 05 Jun, 2025
                </p>
              </div>
            </div>

            {/* Subtotal and Checkout */}
            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-900">Sub Total</span>
                <span className="font-bold text-xl">₹{subtotal}.00</span>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={addToCart}
                  variant="outline"
                  className="w-full border-red-200 text-red-600 hover:bg-red-50 bg-transparent py-3"
                >
                  ADD TO CART
                </Button>
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 font-medium">
                  PROCESSED TO CHECKOUT
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
