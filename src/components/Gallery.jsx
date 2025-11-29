"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const images = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
];

const MasonryGallery = () => {
  const refs = useRef([]);
  refs.current = [];

  const addRef = (el) => {
    if (el && !refs.current.includes(el)) refs.current.push(el);
  };

  useLayoutEffect(() => {
    refs.current.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        }
      );
    });
  }, []);

  return (
    <section className="min-h-screen bg-[#f7f5f1] px-4 md:px-12 lg:px-20 py-20 font-serif">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        {/* LEFT TITLE BLOCK */}
        <div className="md:w-1/4">
          <h2 className="text-4xl md:text-5xl font-light tracking-wide text-stone-800">
            Weddings
          </h2>
          <p className="mt-2 text-sm uppercase tracking-[0.3em] text-stone-500">
            2018
          </p>
        </div>

        {/* RIGHT MASONRY IMAGE GRID */}
        <div className="md:w-3/4 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((url, i) => (
            <div
              key={i}
              ref={addRef}
              className="overflow-hidden group cursor-pointer"
            >
              <img
                src={url}
                className="w-full mb-4 transition duration-500 group-hover:scale-105"
                alt="Gallery"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MasonryGallery;
