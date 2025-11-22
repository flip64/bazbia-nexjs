"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX, FiShoppingCart } from "react-icons/fi";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* لوگو */}
          <div className="flex-shrink-0">
            <Link href="/">
              <h1 className="text-2xl font-bold text-orange-500">بازبیا</h1>
            </Link>
          </div>

          {/* جستجو - فقط دسکتاپ */}
          <div className="hidden md:flex flex-1 mx-4">
            <input
              type="text"
              placeholder="جستجو در فروشگاه..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          {/* دکمه‌ها و سبد خرید */}
          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="px-3 py-1 rounded text-gray-700 hover:bg-gray-100"
            >
              ورود
            </Link>
            <Link
              href="/signup"
              className="px-3 py-1 rounded bg-orange-500 text-white hover:bg-orange-600"
            >
              ثبت‌نام
            </Link>
            <Link href="/cart" className="relative">
              <FiShoppingCart className="w-6 h-6 text-gray-700 hover:text-orange-500" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                3
              </span>
            </Link>

            {/* منوی موبایل */}
            <button className="md:hidden" onClick={toggleMenu}>
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* منوی موبایل */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200 px-4 py-2 space-y-2">
          <Link href="#" className="block text-gray-700 hover:text-orange-500">
            دسته ۱
          </Link>
          <Link href="#" className="block text-gray-700 hover:text-orange-500">
            دسته ۲
          </Link>
          <Link href="#" className="block text-gray-700 hover:text-orange-500">
            دسته ۳
          </Link>
        </nav>
      )}
    </header>
  );
}
