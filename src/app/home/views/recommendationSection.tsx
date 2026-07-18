"use client";
import React, { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductRecommendation } from "../interfaces/ProductRecommendation";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/app/utils/product";

/**
 * MeowSpace - Product Slider (Next.js + Tailwind CSS)
 *
 * A high-fidelity product carousel component based on the user's reference.
 * Features clean product cards with badges, price formatting, and brand tags,
 * integrated into the "Warm Petcare Modern" design system.
 */

const RecommendationSection = ({
  recommendationsData,
}: {
  recommendationsData: any;
}) => {
  const scrollContainerRef = useRef<any>(null);
  const products: ProductRecommendation[] = recommendationsData?.data || [];
  // const products = [
  //   {
  //     id: 1,
  //     name: "Royal Canin Indoor Adult (4kg) Dry Makanan...",
  //     price: "Rp628.090",
  //     image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=400&auto=format&fit=crop",
  //     shop: "Royal Canin Official Shop",
  //     isOfficial: true
  //   },
  //   {
  //     id: 2,
  //     name: "Royal Canin Indoor Adult (2kg) Dry Makanan...",
  //     price: "Rp343.470",
  //     image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=400&auto=format&fit=crop",
  //     shop: "Royal Canin Official Shop",
  //     isOfficial: true
  //   },
  //   {
  //     id: 3,
  //     name: "JINISO Jaket Jeans Oversize Origin Black...",
  //     price: "Rp276.500",
  //     originalPrice: "Rp627.143",
  //     discount: "56%",
  //     image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=400&auto=format&fit=crop",
  //     shop: "Jiniso Official Store",
  //     isOfficial: true,
  //     stockInfo: "Sisa 1"
  //   },
  //   {
  //     id: 4,
  //     name: "JINISO Big Size Jaket Jeans Oversize Origin...",
  //     price: "Rp276.500",
  //     originalPrice: "Rp627.143",
  //     discount: "56%",
  //     image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=400&auto=format&fit=crop",
  //     shop: "Jiniso Official Store",
  //     isOfficial: true,
  //     stockInfo: "Sisa 1"
  //   },
  //   {
  //     id: 5,
  //     name: "Fav Beauty Brightening Combo | Serum Day...",
  //     price: "Rp219.000",
  //     image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=400&auto=format&fit=crop",
  //     shop: "early bird store",
  //     isOfficial: true
  //   },
  //   {
  //     id: 6,
  //     name: "[Domma] Paperbag Domma's Scooby Doo...",
  //     price: "Rp50.000",
  //     image: "https://images.unsplash.com/photo-1544816153-16ad4614ff28?q=80&w=400&auto=format&fit=crop",
  //     shop: "Domma",
  //     isOfficial: true
  //   }
  // ];

  const scroll = (direction: string) => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      scrollContainerRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    console.log(
      "Rendering RecommendationSection with products:",
      recommendationsData,
    );
  }, [recommendationsData]);
  return (
    <section className="bg-white py-12 font-['Be_Vietnam_Pro',sans-serif] text-[#4a3a35]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl text-[#34c388]  tracking-tight">
            Dipilih Khusus{" "}
            <span className="font-bold text-[#0f172a]">Untukmu</span>
          </h2>
          <button className="flex items-center gap-1.5 text-sm font-bold text-[#1e40af] hover:underline">
            Lihat Semua
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Slider Container */}
        <div className="relative group">
          {/* Controls */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-[#f0ebe7] flex items-center justify-center text-[#4a3a35] hover:bg-[#f8f3ee] transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-[#f0ebe7] flex items-center justify-center text-[#4a3a35] hover:bg-[#f8f3ee] transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronRight size={24} />
          </button>

          {/* Product Cards Grid/Scroll */}
          <div
            ref={scrollContainerRef}
            className="
flex
gap-4
overflow-x-auto
scroll-smooth
snap-x
 [touch-action:auto]

[-webkit-overflow-scrolling:touch]
scrollbar-hide
"
           >
            {products.map((product) => (
              <div
                key={product.id}
   className="
    min-w-[170px]
    w-[170px]
    md:min-w-[190px]
    md:w-[190px]
    lg:min-w-[210px]
    lg:w-[210px]
    rounded-xl
    border
    border-[#f0ebe7]
    overflow-hidden
    bg-white
    hover:shadow-lg
    transition-shadow
    shrink-0
    snap-start
  "

                // className="min-w-[210px] w-[210px] bg-white rounded-xl border border-[#f0ebe7] overflow-hidden hover:shadow-lg transition-shadow cursor-pointer snap-start flex flex-col"
              >
                {/* Image Section */}
                <div className="relative aspect-square bg-[#f8f3ee] overflow-hidden">
                  <img
                    src={product.primary_photo}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  {product.stock && (
                    <div className="absolute top-2 left-2 bg-[#fee2e2] text-[#991b1b] text-[10px] font-bold px-2 py-0.5 rounded">
                      {product.stock}
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="text-sm leading-snug mb-2 line-clamp-2 h-10">
                    {product.title}
                  </h3>

                  <div className="mt-auto">
                    <p className="text-base font-bold text-[#f43f5e] mb-1">
                      {formatPrice(product.price_special)}
                    </p>

                    {product.price && (
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="text-[10px] text-[#8d7a74] line-through">
                          {formatPrice(product.price)}
                        </span>
                        <span className="text-[10px] font-bold text-[#f43f5e]">
                          -0%
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="text-[10px] text-[#8d7a74]">
                        Terjual {product.sold}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 pt-2 border-t border-[#f8f3ee]">
                      <div className="w-4 h-4 bg-[#f8f8f8] rounded-full flex items-center justify-center text-[10px] text-white">
                        🏠
                      </div>
                      <span className="text-[10px] font-medium text-[#8d7a74] truncate">
                        {product.store.toco_name}, {product.store.toco_city}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecommendationSection;
