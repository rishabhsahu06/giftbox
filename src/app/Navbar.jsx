"use client";

import { useState } from "react";
import { Search, Phone, User, ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Navigation items for categories
  const categoryNavItems = [
    { label: "All Categories", href: "/categories" },
    { label: "Rakhi Gifts", href: "/rakhi" },
    { label: "Birthday", href: "/birthday" },
    { label: "Anniversary", href: "/anniversary" },
    { label: "More Gifts", href: "/more-gifts" },
    { label: "Customized", href: "/customized" },
  ];

  // Secondary navigation items
  const secondaryNavItems = [
    { label: "About US", href: "/about" },
    { label: "24x7 Customer Care Support", href: "/support" },
  ];

  // Check if a navigation item is active
  const isActiveNavItem = (href) => pathname === href;

  // Navigation button component for consistency
  const NavButton = ({ href, children, isActive, className = "" }) => (
    <Link href={href}>
      <Button
        variant="ghost"
        className={`
          transition-colors font-medium text-sm whitespace-nowrap
          ${
            isActive
              ? "bg-black text-white hover:bg-gray-800"
              : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          }
          ${className}
        `}
      >
        {children}
      </Button>
    </Link>
  );

  return (
    <nav className="bg-white border-b border-gray-200">
      {/* Main Navigation Bar */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <h1 className="text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors">
                GiftShop
              </h1>
            </Link>
          </div>

          {/* Desktop Center Section */}
          <div className="hidden md:flex items-center space-x-6 flex-1 justify-center">
            {/* Phone Number */}
            <div className="flex items-center space-x-2 text-gray-600">
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">+1 234 567 890</span>
            </div>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for Products"
                className="pl-10 pr-4 py-2 w-full bg-gray-50 border-gray-200 focus:bg-white focus:ring-2 focus:ring-black focus:border-black transition-all"
              />
            </div>
          </div>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/auth/signin">
              <Button
                variant="ghost"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Cart (0)</span>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="hover:bg-gray-100"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for Products"
                className="pl-10 pr-4 py-2 w-full bg-gray-50 border-gray-200 focus:bg-white focus:ring-2 focus:ring-black focus:border-black transition-all"
              />
            </div>

            {/* Mobile Phone */}
            <div className="flex items-center space-x-2 text-gray-600">
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">+1 234 567 890</span>
            </div>

            {/* Mobile User Actions */}
            <div className="flex space-x-4">
              <Link href="/auth/signin">
                <Button
                  variant="ghost"
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 cursor-pointer"
                >
                  <User className="h-4 w-4" />
                  <span >Login</span>
                </Button>
              </Link>
              <Button
                variant="ghost"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 cursor-pointer"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Cart (0)</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Secondary Navigation Bar */}
      <div className="bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
          {/* Desktop Secondary Nav */}
          <div className="flex items-center justify-between h-12 overflow-x-auto">
            {/* Category Navigation */}
            <div className="flex items-center space-x-2">
              {categoryNavItems.map((item) => (
                <NavButton
                  key={item.href}
                  href={item.href}
                  isActive={isActiveNavItem(item.href)}
                >
                  {item.label}
                </NavButton>
              ))}
            </div>

            {/* Secondary Links */}
            <div className="hidden lg:flex items-center space-x-2">
              {secondaryNavItems.map((item) => (
                <NavButton
                  key={item.href}
                  href={item.href}
                  isActive={isActiveNavItem(item.href)}
                  className="whitespace-nowrap"
                >
                  {item.label}
                </NavButton>
              ))}
            </div>
          </div>

          {/* Mobile Secondary Nav */}
          <div className="lg:hidden py-2 border-t border-gray-200">
            <div className="flex items-center space-x-2 overflow-x-auto">
              {secondaryNavItems.map((item) => (
                <NavButton
                  key={item.href}
                  href={item.href}
                  isActive={isActiveNavItem(item.href)}
                  className="whitespace-nowrap"
                >
                  {item.label}
                </NavButton>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
