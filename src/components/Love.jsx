"use client";

import { Quote } from "lucide-react";
import React, { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Love() {
  useLayoutEffect(() => {
    gsap.fromTo(
      ".love-section",
      {
        opacity: 0,
        filter: "blur(15px)",
        y: 50,
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".love-section",
          start: "top 85%",
          once: true, // animates only once
        },
      }
    );
  }, []);

  return (
    <div className="love-section">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 md:py-24 bg-[#f5f3f0]">
        <div className="text-center">
          {/* Location Bar */}
          <div className="inline-flex text-black items-center justify-center border border-gray-400 px-6 md:px-8 py-3 mb-10 md:mb-12">
            <span className="text-[8px] md:text-[9px] tracking-[0.2em]">
              EST 2021
            </span>
            <span className="mx-3 md:mx-4 text-gray-400">|</span>
            <span className="text-[8px] md:text-[9px] tracking-[0.2em]">
              CAPTURE · CREATE · INSPIRE
            </span>
          </div>

          {/* Quote Icon */}
          <div className="flex justify-center mb-6 md:mb-8 text-black">
            <Quote className="w-8 h-8 md:w-10 md:h-10 fill-current" />
          </div>

          {/* Main Heading */}
          <h2
            className="text-[32px] md:text-[40px] text-black lg:text-[48px] tracking-[0.15em] mb-4 md:mb-6"
            style={{ fontFamily: "serif" }}
          >
            YOUR LOVE
          </h2>

          {/* Subheading */}
          <h3 className="text-[9px] md:text-[10px] text-black tracking-[0.3em] mb-8 md:mb-10">
            CAPTURED BEAUTIFULLY
          </h3>

          {/* Description */}
          <p className="text-[11px] md:text-[12px] text-black leading-relaxed max-w-2xl mx-auto mb-8 md:mb-10 text-gray-700 px-4">
            Design Media brings together artistic photography and modern visual
            design to create clean, striking, story-driven content. We capture
            real moments with style and intention, turning memories and ideas
            into timeless, beautifully crafted visuals.
          </p>

          {/* CTA Button */}
          <a
            href="#"
            className="inline-block border text-black border-gray-800 px-8 md:px-10 py-3 text-[9px] tracking-[0.25em] hover:bg-gray-800 hover:text-white transition-all duration-300"
          >
            VISIT PAGE
          </a>
        </div>
      </div>
    </div>
  );
}

export default Love;
