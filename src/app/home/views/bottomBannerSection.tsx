// import React from 'react';

/**
 * MeowSpace - Promotional Banners (Furkids & Curtains)
 * 
 * High-fidelity Next.js + Tailwind CSS components based on the provided Shopify 
 * HTML snippets and reference image. Features large, full-width promotional 
 * banners with clean integrated typography and button overlays.
 */

const BottomBannerSection = () => {
  return (
    <div className="bg-white font-['Be_Vietnam_Pro',sans-serif]">
      {/* Furkids Banner */}
      <section className="w-full py-4">
        <div className="max-w-[1400px] mx-auto px-6 overflow-hidden">
          <div className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
            <a href="/collections/furkids" className="block relative overflow-hidden">
              <img 
                src="https://cdn.shopify.com/s/files/1/0688/9301/6291/files/IDN_-ECID-Main-Banners-Petss.jpg?v=1719381770" 
                alt="Peliharaan Anda, Passion Kami - #NitoriPets" 
                className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-700"
              />
              
              {/* Overlay Content (Simulated based on image visual) */}
              {/* <div className="absolute inset-0 flex flex-col items-center justify-start pt-12 md:pt-20 text-center pointer-events-none px-4">
                <h2 className="text-2xl md:text-4xl font-bold text-[#1e293b] mb-4">
                  Peliharaan Anda, Passion Kami
                </h2>
                <div className="hidden md:block max-w-2xl">
                  <p className="text-[#4a3a35] font-bold text-lg mb-2">#NitoriPets</p>
                  <p className="text-sm text-[#4a3a35] mb-6">
                    Serangkaian furniture special, aksesori dan perlengkapan tidur pilihan khusus dari NITORI untuk "Paw-friends" anda
                  </p>
                </div>
                <div className="mt-4 pointer-events-auto">
                   <button className="px-8 py-2.5 bg-white border border-[#4a3a35] text-[#4a3a35] rounded-full text-sm font-bold hover:bg-[#4a3a35] hover:text-white transition-all shadow-sm">
                    Lihat koleksi &gt;
                   </button>
                </div>
              </div> */}
            </a>
          </div>
        </div>
      </section>

      {/* Sheer, Gorden & Tirai Banner */}
      <section className="w-full py-8 md:py-12">
        <div className="max-w-[1400px] mx-auto px-6 overflow-hidden">
          <div className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
            <a href="/collections/ready-made-curtains-accessories" className="block relative overflow-hidden">
              <img 
                src="https://cdn.shopify.com/s/files/1/0688/9301/6291/files/IDN_-ECID-Main-Banners-Curtain.jpg?v=1719381520" 
                alt="Sheer, Gorden & Tirai" 
                className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-700"
              />
              
              {/* Left-aligned content overlay (Simulated) */}
              {/* <div className="absolute inset-0 flex items-center justify-start px-8 md:px-16 pointer-events-none">
                <div className="max-w-xs md:max-w-sm text-left">
                  <h2 className="text-3xl md:text-5xl font-bold text-[#1e293b] leading-tight mb-4">
                    Sheer, Gorden & Tirai
                  </h2>
                  <p className="text-sm md:text-base text-[#4a3a35] mb-8 leading-relaxed font-medium">
                    Untuk setiap sudut rumah anda di musim panas
                  </p>
                  <div className="pointer-events-auto">
                    <button className="px-8 py-2.5 bg-white border border-[#4a3a35] text-[#4a3a35] rounded-full text-sm font-bold hover:bg-[#4a3a35] hover:text-white transition-all shadow-sm">
                      Lihat koleksi &gt;
                    </button>
                  </div>
                </div>
              </div> */}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BottomBannerSection;