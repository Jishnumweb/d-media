"use client";

import React, { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Reusable component
const GalleryItem = ({ title, subtitle, imageUrl, altText, index, addRef }) => (
  <div
    ref={(el) => addRef(el)}
    className="gallery-card flex flex-col items-center text-center p-4 opacity-0 translate-y-10"
  >
    {/* Image Container */}
    <div className="relative w-full aspect-square overflow-hidden mb-6 shadow-md cursor-pointer">
      <div className="shutter absolute inset-0 bg-stone-800 z-10" />
      <div
        className="img w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
        aria-label={altText}
      />
    </div>

    {/* Title */}
    <h3 className="font-serif text-xl font-normal tracking-wide text-gray-800 mb-1">
      {title}
    </h3>

    <p className="uppercase text-xs tracking-widest text-gray-500 mb-4">
      {subtitle}
    </p>

    <button className="uppercase text-xs tracking-widest text-gray-700 px-6 py-2 border border-gray-400 hover:bg-gray-200 transition duration-300 w-full max-w-[200px]">
      View Gallery
    </button>
  </div>
);

const GalleriesPage = () => {
  const cardRefs = useRef([]);
  cardRefs.current = [];

  const addRef = (el) => {
    if (el && !cardRefs.current.includes(el)) cardRefs.current.push(el);
  };

  useLayoutEffect(() => {
    cardRefs.current.forEach((card, i) => {
      const shutter = card.querySelector(".shutter");

      gsap.set(shutter, { y: "0%" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(shutter, {
        y: "100%",
        duration: 1.2,
        ease: "power4.inOut",
      }).to(
        card,
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=1"
      );
    });
  }, []);

  const galleries = [
    {
      id: 1,
      title: "Barbara & Davide",
      subtitle: "LAKE OF COMO WEDDING",
      imageUrl: "/images/1.jpg",
    },
    {
      id: 2,
      title: "Julie & Mark",
      subtitle: "FLORENCE ENGAGEMENT",
      imageUrl: "/images/2.jpg",
    },
    {
      id: 3,
      title: "Carla",
      subtitle: "CARLAS PORTRAIT",
      imageUrl: "/images/3.jpg",
    },
    {
      id: 4,
      title: "Vivienne & Yassine",
      subtitle: "CAPRI WEDDING",
      imageUrl: "/images/4.jpg",
    },
    {
      id: 5,
      title: "Valentina & Luca",
      subtitle: "PORTOFINO WEDDING",
      imageUrl: "/path/to/image5.jpg",
    },
    {
      id: 6,
      title: "Nora & Carlos",
      subtitle: "PALERMO WEDDING",
      imageUrl: "/path/to/image6.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-100 font-sans  text-gray-700">
      <header className="py-0 text-center px-4">
        <h1 className="font-serif text-3xl italic font-light text-gray-800 tracking-wider">
          We
        </h1>
        <h2 className="font-serif text-5xl sm:text-6xl font-normal uppercase tracking-widest text-gray-800 -mt-2 mb-12">
          CAPTURE
        </h2>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {galleries.map((gallery, i) => (
            <GalleryItem
              key={gallery.id}
              {...gallery}
              index={i}
              addRef={addRef}
            />
          ))}
        </div>
      </main>

      <div className="w-full text-center mt-20 pb-16">
        <div className="max-w-xl mx-auto border-t border-gray-400 pt-8">
          <a
            href="#contact"
            className="uppercase text-xs tracking-[0.2em] text-gray-600 hover:text-gray-800 transition duration-300"
          >
            WORK WITH ME
          </a>
        </div>
      </div>
    </div>
  );
};

export default GalleriesPage;
