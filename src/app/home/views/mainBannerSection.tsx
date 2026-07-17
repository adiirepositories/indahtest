

"use client"

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * MeowSpace - Main Hero Banner Slider
 * 
 * A high-fidelity Next.js + Tailwind CSS component featuring a responsive 
 * image slider for homepage promotions.
 */

const MainBannerSection = ({ bannersData }: { bannersData: any }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
const mainBanners: any = bannersData.pageProps.mainBanners || [];
 useEffect(() => {

      console.log("Rendering MainBannerSection with banners:", mainBanners);

  },


   [bannersData]);


//   const banners = [

 
// {
// id: 
// "bcd25332-5a2a-4bc9-8b67-bc1b7e39da8b",
// desktop: 
// "https://d13eru2cpf9i9v.cloudfront.net/toco/a93b5fe3-5518-499c-9583-c50b0a2db987-TC-OCBC-HOMEPAGE-JUN.webp",
// desktop_url: 
// "article/promo-spesial-ocbc-cashback-total-hingga-rp450-ribu?utm_source=homebanner&utm_medium=text&utm_campaign=promo&utm_content=ocbc",
// mobile: 
// "https://d13eru2cpf9i9v.cloudfront.net/toco/a93b5fe3-5518-499c-9583-c50b0a2db987-TC-OCBC-HOMEPAGE-JUN.webp",
// mobile_url: 
// "https://toco.id/article/promo-spesial-ocbc-cashback-total-hingga-rp450-ribu",
// }
//  ,
// {
// id: 
// "4455fa58-fe61-4c0e-930d-bfc1a5e76646",
// desktop: 
// "https://d13eru2cpf9i9v.cloudfront.net/toco/1c89f891-62cc-480f-8468-3c20268c088a-TC-LIONPARCEL-HOMEPAGE-JUL.webp",
// desktop_url: 
// "article/belanja-tanpa-mikir-ongkir-yuk-pakai-promo-lion-parcel",
// mobile: 
// "https://d13eru2cpf9i9v.cloudfront.net/toco/1c89f891-62cc-480f-8468-3c20268c088a-TC-LIONPARCEL-HOMEPAGE-JUL.webp",
// mobile_url: 
// "/article/belanja-tanpa-mikir-ongkir-yuk-pakai-promo-lion-parcel"
// },
// {
// id:
// "be510ac2-16b6-4536-b5da-3493325aefd9",
// desktop: 
// "https://d13eru2cpf9i9v.cloudfront.net/toco/298b30f5-2e23-4fc4-bed7-b1f55808907e-TC-CAMPAIGN-PIALADUNIA-HOMEPAGE-MEI-REV.webp",
// desktop_url: 
// "campaign/promo-piala-dunia",
// mobile: 
// "https://d13eru2cpf9i9v.cloudfront.net/toco/298b30f5-2e23-4fc4-bed7-b1f55808907e-TC-CAMPAIGN-PIALADUNIA-HOMEPAGE-MEI-REV.webp",
// mobile_url: 
// "/campaign/promo-piala-dunia"
// }
//   ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === mainBanners.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? mainBanners.length - 1 : prev - 1));
  };

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full bg-white py-6 font-['Be_Vietnam_Pro',sans-serif]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative group overflow-hidden rounded-[24px] shadow-lg shadow-[#6b4f44]/5">
          
          {/* Slides Container */}
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {mainBanners.map((banner:any) => (
              <a 
                key={banner.id}
                href={banner.desktop_url}
                className="min-w-full block relative aspect-[21/9] md:aspect-[25/8] overflow-hidden"
              >
                <img 
                  src={banner.desktop} 
                  alt={banner.id} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </a>
            ))}
          </div>

          {/* Controls */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-[#4a3a35] shadow-md hover:bg-white transition-all opacity-0 group-hover:opacity-100 z-10"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-[#4a3a35] shadow-md hover:bg-white transition-all opacity-0 group-hover:opacity-100 z-10"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {mainBanners.map((_:any, idx:any) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainBannerSection;
