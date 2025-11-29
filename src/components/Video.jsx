export default function Videos() {
  return (
    <div className=" bg-[#f5f3f0]">
      {/* Header */}
      <div className="text-center py-12 md:py-16">
        <h1
          className="text-[32px] md:text-[40px] text-black lg:text-[48px] tracking-[0.15em] mb-4"
          style={{ fontFamily: "serif" }}
        >
          WEDDING FILM
        </h1>
        <p className="text-[9px] md:text-[10px] tracking-[0.3em] text-gray-600">
          ANSHANA & NASEEF · KERALA
        </p>
      </div>

      {/* Video */}
      <div className="w-full lg:aspect-[16/7] aspect-[16/9] overflow-hidden">
        <video
          src="https://player.cloudinary.com/embed/?cloud_name=didazuttz&public_id=vide2_y6icza&profile=cld-default"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
