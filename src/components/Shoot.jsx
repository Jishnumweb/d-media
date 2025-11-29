"use client";

import React, { useState } from "react";

const gallery = [
  { img: "/images/p1.jpg" },
  { img: "/images/p2.jpg" },
  { img: "/images/p3.jpg" },
  { img: "/images/p4.jpg" },
  { img: "/images/p5.jpg" },
  { img: "/images/p6.jpg" },
  { img: "/images/p7.jpg" },
  { img: "/images/p8.jpg" },
  { img: "/images/2.jpg" },
  { img: "/images/p10.jpg" },
  { img: "/images/p11.jpg" },
  { img: "/images/4.webp" },
];

const Shoot = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="py-0 mt-20 bg-[#F7F5F1] font-serif ">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h3 className="text-[9px] text-center md:text-[10px] text-black tracking-[0.3em] mb-3 mt-8 md:mb-10">
          EMOTIONS FROZEN IN TIME
        </h3>

        {/* Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-4 gap-2">
          {gallery.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center cursor-pointer"
              onClick={() => setSelectedImage(item.img)} // OPEN MODAL
            >
              <div className="w-full aspect-[3/4] overflow-hidden">
                <img
                  src={item.img}
                  alt="gallery"
                  className="w-full h-full object-cover hover:scale-105 duration-500"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="w-full flex justify-center mt-8 mb-16">
          <a
            href="#"
            className="inline-block border text-black border-gray-800 px-8 md:px-10 py-3 text-[9px] tracking-[0.25em] hover:bg-gray-800 hover:text-white transition-all duration-300"
          >
            EXPLORE
          </a>
        </div>
      </div>

      {/* MODAL / LIGHTBOX */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)} // CLOSE MODAL ON CLICK
        >
          <img
            src={selectedImage}
            className="max-w-[90%] max-h-[90%] object-contain rounded-md shadow-lg"
            alt="full"
          />
        </div>
      )}
    </section>
  );
};

export default Shoot;
