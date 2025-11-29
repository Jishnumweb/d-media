"use client";

import { useState, useLayoutEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "./Navbar";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    "/images/wed2.jpg",
    "/images/wed1.jpg",
    "/images/wed3.jpg",
  ];

  const portfolioItems = [
    {
      image: "/images/wed4.jpg",
      category: "WEDDING SHOOT",
    },
    {
      image: "/images/party1.jpg",
      category: "BRIDAL SHOOT",
    },
    {
      image: "/images/nb1.jpg",
      category: "NEW BORN SHOOT",
    },
    {
      image: "/images/pg1.jpg",
      category: "MATERNITY",
    },
    {
      image: "/images/1.jpg",
      category: "TRENDING SHOOT",
    },
    {
      image: "/images/wed7.jpg",
      category: "COUPLES",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  // LEFT TO RIGHT SHUTTER SCROLL ANIMATION
  useLayoutEffect(() => {
    const items = gsap.utils.toArray(".shutter-item");

    items.forEach((item) => {
      const img = item.querySelector("img");

      gsap.fromTo(
        img,
        { clipPath: "inset(0 100% 0 0)" }, // Start fully hidden from right
        {
          clipPath: "inset(0 0% 0 0)", // Reveal fully
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            once: true,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f3f0]">
      <Navbar />

      {/* Hero Section */}
      <div className="relative mt-18 md:mt-24 mb-12 md:mb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Mobile Carousel */}
          <div className="lg:hidden">
            <div className="relative h-[400px] md:h-[500px] overflow-hidden">
              {heroImages.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    index === currentSlide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={image}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Dots + Controls */}
            <div className="flex justify-center items-center gap-3 mt-6">
              <button onClick={prevSlide} aria-label="Previous" className="p-1">
                <ChevronLeft className="w-4 h-4 text-gray-400" />
              </button>
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all ${
                    index === currentSlide
                      ? "w-2 h-2 bg-gray-800"
                      : "w-1.5 h-1.5 bg-gray-300"
                  } rounded-full`}
                />
              ))}
              <button onClick={nextSlide} aria-label="Next" className="p-1">
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Desktop 3 Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-1">
            {heroImages.map((image, index) => (
              <div key={index} className="aspect-[4/5] overflow-hidden">
                <img
                  src={image}
                  alt={`Hero image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-12 md:pb-20">
        <div className="text-center mb-12 md:mb-16">
          <h1
            className="text-[10px] text-black md:text-[11px] tracking-[0.3em] mb-4"
            style={{ fontFamily: "serif" }}
          >
            CINEMATIC COUPLE &<br /> LIFESTYLE PHOTOGRAPHY
          </h1>
          <p className="text-[8px] md:text-[9px] tracking-[0.25em] text-gray-600 mt-6 px-4">
            CRAFTING TIMELESS VISUALS THAT SPEAK WITHOUT WORDS
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {portfolioItems.map((item, index) => (
            <div key={index} className="group cursor-pointer shutter-item">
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
