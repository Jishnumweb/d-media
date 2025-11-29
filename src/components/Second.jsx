"use client";

import React from "react";

const BlushPhotographySection = () => {
  return (
    // Outer container: Full width, white background, centered padding
    <div className="w-full bg-white py-5 sm:py-32 px-4">
      {/* Inner container: Max width for content, centered */}
      <div className="max-w-4xl mx-auto text-center text-gray-800">
        {/* --- 1. Main Heading --- */}
        {/* Uses a bold, uppercase style with generous letter-spacing to simulate a classic serif look */}
        <h2 className="font-serif text-xl sm:text-2xl font-bold uppercase tracking-widest mb-10 leading-tight">
          THE BEST MOMENTS IN LIFE SHOULD MAKE YOU BLUSH
        </h2>

        {/* --- 2. Body Paragraph --- */}
        {/* Narrow text block with light, thin font-weight */}
        <p className="max-w-xl mx-auto text-sm sm:text-base font-light tracking-wide mb-12 leading-relaxed text-gray-700">
          Blush Photography is for the free spirited. The brides who will kick
          off their shoes when the dance floor gets going, and the ones who
          don't mind getting their dress a little dirty or their hair a little
          wind tousled in the name of an amazing photo.
        </p>

        {/* --- 3. Signature Element --- */}
        {/* This is a placeholder for the cursive signature image. 
           In a real project, this would be an optimized image file (PNG/SVG). */}
        <div className="w-full mt-10">
          {/* Using a placeholder div to simulate the size and style of a signature image */}
          <div
            className="inline-block h-12 sm:h-16 w-32 sm:w-48 bg-transparent"
            aria-label="Signature of Photographer"
          >
            {/* For a direct visual representation, you would use an Image tag: */}
            {/* <img 
                src="/path/to/signature-image.png" 
                alt="Photographer's Signature" 
                className="w-full h-auto"
            /> */}

            {/* Text simulation for the signature style */}
            {/* <p
              className="text-2xl lg:text-3xl font-handwriting text-gray-800 italic"
              style={{
                // Custom font styling for a signature look, if a custom font is imported
                fontFamily: "cursive, sans-serif",
              }}
            >
              Design Media.
            </p> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlushPhotographySection;
