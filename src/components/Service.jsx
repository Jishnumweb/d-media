"use client";

import React, { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const gallery = [
  {
    img: "/images/wed1.jpg",
    title: "NAME & NAME",
    subtitle: "WEDDING",
  },
  {
    img: "/images/wed2.jpg",
    title: "NAME & NAME",
    subtitle: "WEDDING",
  },
  {
    img: "/images/wed3.jpg",
    title: "NAME & NAME",
    subtitle: "WEDDING",
  },
  {
    img: "/images/wed5.jpg",
    title: "NAME & NAME",
    subtitle: "WEDDING",
  },
  {
    img: "/images/wed6.jpg",
    title: "NAME & NAME",
    subtitle: "WEDDING",
  },
  {
    img: "/images/wed7.jpg",
    title: "NAME & NAME",
    subtitle: "WEDDING",
  },
];

const SimpleGallery = () => {
  useLayoutEffect(() => {
    const items = gsap.utils.toArray(".shutter-item img");

    items.forEach((img) => {
      gsap.fromTo(
        img,
        { clipPath: "inset(0 0 100% 0)" }, // hide from top
        {
          clipPath: "inset(0 0 0 0)", // reveal downward
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: img,
            start: "top 85%",
            once: true, // run once
          },
        }
      );
    });
  }, []);

  return (
    <section className="py-0 bg-[#F7F5F1] font-serif">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h3 className="text-[9px] text-center md:text-[10px] text-black tracking-[0.3em] mb-3 mt-8 md:mb-10">
          LOVE THROUGH OUR LENS
        </h3>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-14">
          {gallery.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center shutter-item"
            >
              {/* Image */}
              <div className="w-full aspect-[3/4] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title */}
              <h3 className="mt-5 text-[13px] tracking-[0.2em] text-stone-800">
                {item.title}
              </h3>

              {/* Subtitle */}
              <p className="text-[10px] tracking-[0.3em] text-stone-500 mt-1 uppercase">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimpleGallery;
