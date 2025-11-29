import Weddings from "@/components/AllGallery";
import Testimonial from "@/components/Extra";
import Camera from "@/components/Extra";
import Footer from "@/components/Footer";
import MasonryGallery from "@/components/Gallery";
import FlorencePortfolio from "@/components/Hero";
import Love from "@/components/Love";
import NewHome from "@/components/NewHero";
import BlushPhotographySite from "@/components/NewHero";
import FijiHomePage from "@/components/NewHero";
import BlushPhotographySection from "@/components/Second";
import Serrvices from "@/components/Serrvices";
import SimpleGallery from "@/components/Service";
import ServiceSection from "@/components/Service";
import GalleriesPage from "@/components/Service2";
import Shoot from "@/components/Shoot";
import Videos from "@/components/Video";
import Image from "next/image";

export default function Home() {
  return (
    <>
    {/* <FlorencePortfolio/> */}
    {/* <BlushPhotographySite/> */}
    <NewHome/>
    <Love/>
    {/* <BlushPhotographySection/> */}
    <SimpleGallery/>
    {/* <GalleriesPage/> */}
    {/* <Weddings/> */}
    <Videos/>
    <Shoot/>
    <Serrvices/>
    <Footer/>
    {/* <Camera/> */}
    {/* <Testimonial/> */}
    </>
 
  );
}
