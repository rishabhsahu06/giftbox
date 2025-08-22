"use client";

import { useState } from "react";
import { Search, Phone, User, ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-gray-900">GiftShop</h1>
          </div>

          <div className="hidden md:flex items-center space-x-6 flex-1 justify-center">
            <div className="flex items-center space-x-2 text-gray-600">
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">+1 234 567 890</span>
            </div>

            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for Products"
                className="pl-10 pr-4 py-2 w-full bg-gray-50 border-gray-200 focus:bg-white"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <User className="h-4 w-4" />
              <span>Login</span>
            </Button>
            <Button
              variant="ghost"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Cart (0)</span>
            </Button>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for Products"
                className="pl-10 pr-4 py-2 w-full bg-gray-50 border-gray-200"
              />
            </div>

            <div className="flex items-center space-x-2 text-gray-600">
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">+1 234 567 890</span>
            </div>

            <div className="flex space-x-4">
              <Button
                variant="ghost"
                className="flex items-center space-x-2 text-gray-600"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </Button>
              <Button
                variant="ghost"
                className="flex items-center space-x-2 text-gray-600"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Cart (0)</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-12 overflow-x-auto">
            <div className="flex items-center space-x-6 text-sm font-medium text-gray-700 whitespace-nowrap">
              <button className="hover:text-gray-900 transition-colors">
                All Categories
              </button>
              <button className="hover:text-gray-900 transition-colors">
                Rakhi Gifts
              </button>
              <button className="hover:text-gray-900 transition-colors">
                Birthday
              </button>
              <button className="hover:text-gray-900 transition-colors">
                Anniversary
              </button>
              <button className="hover:text-gray-900 transition-colors">
                More Gifts
              </button>
              <button className="hover:text-gray-900 transition-colors">
                Customized
              </button>
            </div>

            <div className="hidden lg:flex items-center space-x-6 text-sm font-medium text-gray-700">
              <button className="hover:text-gray-900 transition-colors">
                About US
              </button>
              <button className="hover:text-gray-900 transition-colors whitespace-nowrap">
                24x7 Customer Care Support
              </button>
            </div>
          </div>

          <div className="lg:hidden py-2 border-t border-gray-200">
            <div className="flex items-center space-x-4 text-sm font-medium text-gray-700 overflow-x-auto">
              <button className="hover:text-gray-900 transition-colors whitespace-nowrap">
                About US
              </button>
              <button className="hover:text-gray-900 transition-colors whitespace-nowrap">
                24x7 Customer Care Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
