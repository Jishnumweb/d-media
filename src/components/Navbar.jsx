"use client";

import { Menu, X } from "lucide-react";
import React, { useState } from "react";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-[#f5f3f0] z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-6">
          {/* Mobile Navigation */}
          <div className="flex lg:hidden text-black items-center justify-between">
            <div className="flex justify-center items-center w-full">
              <img
                src="/images/logo.png"
                alt=""
                className="h-14 object-contain"
              />
            </div>
            <div className="fixed right-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex text-black items-center justify-center gap-12">
            <a
              href="#"
              className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
            >
              HOME
            </a>
            <a
              href="#"
              className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
            >
              ABOUT
            </a>
            <a
              href="#"
              className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
            >
              BLOG
            </a>
            <img
              src="/images/logo.png"
              alt=""
              className="h-14 object-contain"
            />
            <a
              href="#"
              className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
            >
              PORTFOLIO
            </a>
            <a
              href="#"
              className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
            >
              PAGES
            </a>
            <a
              href="#"
              className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
            >
              CONTACT
            </a>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#f5f3f0] border-t border-gray-200">
            <div className="px-4 py-6 flex flex-col gap-4 text-black">
              <a
                href="#"
                className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                HOME
              </a>
              <a
                href="#"
                className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                ABOUT
              </a>
              <a
                href="#"
                className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                BLOG
              </a>
              <a
                href="#"
                className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                PORTFOLIO
              </a>
              <a
                href="#"
                className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                PAGES
              </a>
              <a
                href="#"
                className="text-[10px] tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                CONTACT
              </a>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}

export default Navbar;
