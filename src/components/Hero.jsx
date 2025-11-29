"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SocialIcon = ({ children }) => (
  <div className="w-8 h-8 rounded-full border border-stone-400 flex items-center justify-center cursor-pointer hover:bg-stone-100 transition duration-300">
    {children}
  </div>
);

const FlorencePortfolio = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const containerRef = useRef(null);
  const shutterRefs = useRef([]);
  shutterRefs.current = [];

  const addShutterRef = (el) => {
    if (el && !shutterRefs.current.includes(el)) {
      shutterRefs.current.push(el);
    }
  };

  useGSAP(() => {
    gsap.to(shutterRefs.current, {
      y: "-100%",
      duration: 1.3,
      stagger: 0.15,
      ease: "power4.inOut",
    });
  }, []);

  return (
    <div className={`min-h-screen bg-white font-serif`} ref={containerRef}>
      <header
        className={`w-full py-8 px-4 sm:px-8 border-b border-stone-300 text-stone-700`}
      >
        <nav className="flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto">
          <div className="flex space-x-6 uppercase tracking-widest text-sm order-2 sm:order-1 mt-4 sm:mt-0">
            <a
              href="#about"
              className="hover:text-stone-500 transition duration-300"
            >
              About
            </a>
            <a
              href="#packages"
              className="hover:text-stone-500 transition duration-300"
            >
              Packages
            </a>
            <a
              href="#gallery"
              className="hover:text-stone-500 transition duration-300"
            >
              Gallery
            </a>
            <a
              href="#contact"
              className="hover:text-stone-500 transition duration-300"
            >
              Contact
            </a>
          </div>

          <div className="flex flex-col items-center order-1 sm:order-2">
            <img
              src="/images/logo.png"
              alt=""
              className="h-14 object-contain"
            />
            {/* <p className="uppercase text-xs tracking-widest">Photography</p> */}
          </div>

          <div className="flex space-x-3 order-3 mt-4 sm:mt-0">
            <SocialIcon>
              <span className="text-xs">T</span>
            </SocialIcon>
            <SocialIcon>
              <span className="text-xs">I</span>
            </SocialIcon>
            <SocialIcon>
              <span className="text-xs">P</span>
            </SocialIcon>
          </div>
        </nav>
      </header>

      <main className=" mx-auto py-12 px-4 sm:px-8">
        <div className="w-full relative lg:aspect-[16/9] aspect-[16/16] overflow-hidden shadow-lg">
          <video
            src="/images/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          ></video>

          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
            <h2 className="text-2xl md:text-6xl font-light tracking-widest">
              Florence Wedding Photography
            </h2>
            <p className="text-sm md:text-base mt-4 tracking-[0.35em] uppercase">
              Capturing Timeless Moments
            </p>
          </div>
        </div>
      </main>

      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          ref={addShutterRef}
          className="fixed top-0 left-0 w-[20vw] h-full bg-stone-800 z-50"
          style={{ left: `${i * 20}vw` }}
        ></div>
      ))}
    </div>
  );
};

export default FlorencePortfolio;
