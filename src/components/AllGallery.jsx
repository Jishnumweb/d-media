"use client";

import dynamic from "next/dynamic";

const Masonry = dynamic(
  () => import("react-responsive-masonry").then((mod) => mod.default),
  { ssr: false }
);
const ResponsiveMasonry = dynamic(
  () => import("react-responsive-masonry").then((mod) => mod.ResponsiveMasonry),
  { ssr: false }
);

export default function Weddings() {
  const weddingImages = [
    {
      url: "https://images.unsplash.com/photo-1604432833722-d89f0be80330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwYnJpZGUlMjBib3VxdWV0fGVufDF8fHx8MTc2NDQxMTg3MXww&ixlib=rb-4.1.0&q=80&w=1080",
      height: "tall",
    },
    {
      url: "https://images.unsplash.com/photo-1656103743142-229f0adaf068?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjQzOTcwMzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      height: "medium",
    },
    {
      url: "https://images.unsplash.com/photo-1601518809210-24ad6f01ac7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMGdyb29tJTIwbW91bnRhaW58ZW58MXx8fHwxNzY0NDExODcyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      height: "medium",
    },
    {
      url: "https://images.unsplash.com/photo-1732594846181-e30c519d0cff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwa2lzc3xlbnwxfHx8fDE3NjQ0MTE4NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      height: "tall",
    },
    {
      url: "https://images.unsplash.com/photo-1729773173866-022d39fc6c50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMHBvcnRyYWl0JTIwdmVpbHxlbnwxfHx8fDE3NjQ0MTE4NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      height: "tall",
    },
    {
      url: "https://images.unsplash.com/photo-1721635238761-569bcfb3b88e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwd2Fsa2luZ3xlbnwxfHx8fDE3NjQ0MTE4NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      height: "medium",
    },
    {
      url: "https://images.unsplash.com/photo-1554216802-150c76f2fbfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMGZsb3dlciUyMGNyb3dufGVufDF8fHx8MTc2NDQxMTg3NHww&ixlib=rb-4.1.0&q=80&w=1080",
      height: "tall",
    },
    {
      url: "https://images.unsplash.com/photo-1641739266561-5d96733f5036?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc2NDQxMTg3NHww&ixlib=rb-4.1.0&q=80&w=1080",
      height: "medium",
    },
    {
      url: "https://images.unsplash.com/photo-1760669345794-464d7dfab937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcm9tYW50aWMlMjBpbnRpbWF0ZXxlbnwxfHx8fDE3NjQ0MTE4NzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      height: "tall",
    },
    {
      url: "https://images.unsplash.com/photo-1618153965142-3a6b069eaf63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMGRyZXNzJTIwZGV0YWlsfGVufDF8fHx8MTc2NDQxMTg3NXww&ixlib=rb-4.1.0&q=80&w=1080",
      height: "medium",
    },
    {
      url: "https://images.unsplash.com/photo-1760669346546-b83bfaecb7f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwYmVhY2h8ZW58MXx8fHwxNzY0NDExODc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      height: "medium",
    },
    {
      url: "https://images.unsplash.com/photo-1659090278376-9abe0a8f791a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMGdyb29tJTIwZW1icmFjZXxlbnwxfHx8fDE3NjQ0MTE4NzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      height: "tall",
    },
    {
      url: "https://images.unsplash.com/photo-1731515672817-0491d19c9f19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2VyZW1vbnklMjBvdXRkb29yfGVufDF8fHx8MTc2NDQxMTg3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      height: "medium",
    },
    {
      url: "https://images.unsplash.com/photo-1734337880495-222cb3fbab7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMGhhaXIlMjBhY2Nlc3Nvcmllc3xlbnwxfHx8fDE3NjQ0MTE4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      height: "tall",
    },
    {
      url: "https://images.unsplash.com/photo-1619905155368-47500f5fa2e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwc3Vuc2V0fGVufDF8fHx8MTc2NDQxMTg3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      height: "medium",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f3f0] text-black p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <h1
            className="text-[28px] md:text-[36px] mb-1"
            style={{ fontFamily: "serif" }}
          >
            Weddings 2018
          </h1>
          <p className="text-[9px] md:text-[10px] tracking-[0.3em]">WEDDINGS</p>
        </div>

        {/* Masonry Grid */}
        <ResponsiveMasonry
          columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3, 1200: 4 }}
        >
          <Masonry gutter="16px">
            {weddingImages.map((image, index) => (
              <div key={index} className="overflow-hidden group cursor-pointer">
                <img
                  src={image.url}
                  alt={`Wedding ${index + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{
                    aspectRatio:
                      image.height === "tall"
                        ? "3/4"
                        : image.height === "medium"
                        ? "4/3"
                        : "1/1",
                  }}
                />
              </div>
            ))}
          </Masonry>
        </ResponsiveMasonry>
      </div>
    </div>
  );
}
