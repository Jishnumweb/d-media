import React from "react";

export default function Testimonial() {
  return (
    <div className="min-h-screen bg-[#f5f3f0] flex items-center justify-center p-8">
      <div className="w-full max-w-4xl relative">
        {/* Top decorative image */}
        <div className="absolute top-0 left-0 w-full h-32 overflow-hidden opacity-30">
          <img
            src="https://images.unsplash.com/photo-1578500523703-2201d5f03bcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMHBhbXBhcyUyMGdyYXNzJTIwYmVpZ2V8ZW58MXx8fHwxNzY0NDE2NzkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Decorative grass"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main content card */}
        <div className="bg-[#ebe5dc] rounded-lg shadow-lg p-12 mt-16 relative">
          {/* Circular image */}
          <div className="flex justify-center mb-8">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <img
                src="/images/3.jpg"
                alt="Client testimonial"
                className="w-full h-12 object-cover"
              />
            </div>
          </div>

          {/* Decorative arrows and heading */}
          <div className="flex items-center justify-center gap-6 mb-6">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#8b8175]"
            >
              <path
                d="M19 12H5M5 12L12 19M5 12L12 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <h2
              className="text-center tracking-wider"
              style={{ fontSize: "16px", letterSpacing: "0.15em" }}
            >
              IT WAS JUST DIVINE WORKING WITH THEM!
            </h2>

            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#8b8175]"
            >
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Testimonial text */}
          <p
            className="text-center max-w-2xl mx-auto mb-8 text-[#6b6156]"
            style={{ fontSize: "13px", lineHeight: "1.8" }}
          >
            Mauris habitant dignissim purus vivere tristique dignissim. Aenean
            ante lobortis ultrices sed. Ullamcorper phasellus eu facilisi mi
            porta aliquet. Nam amet nibh vulputate. Habitasse neque magna
            vestibulum imperdiet rhoncus posuere placerat. Commodo dictum magna
            imperdiet etiam libero proin faucibus posuere pulvinar a hac.
          </p>

          {/* Client name */}
          <div className="text-center">
            <p
              className="tracking-widest"
              style={{ fontSize: "11px", letterSpacing: "0.2em" }}
            >
              CLIENT NAME
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
