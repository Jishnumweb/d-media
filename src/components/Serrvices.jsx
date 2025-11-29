"use client";

import { useState, useLayoutEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "./Navbar";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Serrvices() {
  const portfolioItems = [
    {
      image: "/images/p2.jpg",
      category: "PHOTOGRAPHY",
    },
    {
      image: "/images/party1.jpg",
      category: "VIDEOGRAPHY",
    },
    {
      image: "/images/wed2.jpg",
      category: "EVENT VIDEO & LED WALL",
    },
    {
      image:
        "https://i.pinimg.com/736x/02/38/0a/02380a8730592785e50f7831b93ccda0.jpg",
      category: "POSTER & BROUCHUR DESIGNING",
    },
    {
      image:
        "https://i.pinimg.com/1200x/41/4d/e7/414de7fdfdced5901d8145bee35022c7.jpg",
      category: "MEMENTOS",
    },
    {
      image:
        "https://i.pinimg.com/1200x/74/45/f0/7445f0a8b4e7819392e2a6a0fc07fb70.jpg",
      category: "CUP & ALL TYPE PERSONALIZED GIFT",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f3f0]">
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-12 md:pb-20">
        <div className="text-center mb-12 md:mb-16">
          <h1
            className="text-[15px] text-black md:text-[11px] tracking-[0.3em] "
            style={{ fontFamily: "serif" }}
          >
            DESIGNED FOR YOU
          </h1>
          <p className="text-[8px] md:text-[9px] tracking-[0.25em] text-gray-600  px-4">
            Every frame holds a memory, every moment tells a story.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {portfolioItems.map((item, index) => (
            <div key={index} className="group cursor-pointer ">
              <div className="aspect-[3/4] overflow-hidden mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-[10px] md:text-[11px] tracking-[0.2em] text-center mb-1">
                {item.title}
              </h3>
              <p className="text-[8px] md:text-[9px] tracking-[0.25em] text-gray-500 text-center">
                {item.category}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
