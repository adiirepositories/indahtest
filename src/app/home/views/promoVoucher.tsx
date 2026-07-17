

"use client"


import React, { useEffect } from 'react';
import { Truck } from 'lucide-react';

/**
 * MeowSpace - Promo Banner (Free Shipping)
 * 
 * A high-fidelity Next.js + Tailwind CSS component based on the provided reference.
 * Features a dashed-border promo card with a specific "Gratis Ongkir" (Free Shipping)
 * highlight, integrated into the MeowSpace ecosystem.
 */

const PromoVoucer = ({
  PromoVoucerData,
}: {
  PromoVoucerData: any;
}) => {

    
      useEffect(() => {
    
          console.log("Rendering PromoVoucerData :", PromoVoucerData);
    
      },
    
    
       [PromoVoucerData]);
// const PromoVoucer: any = PromoVoucerData?.data[0]|| [];

       
//   return (
//     <section className="bg-white font-['Be_Vietnam_Pro',sans-serif] text-[#4a3a35] py-12">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Section Heading */}
//         <h2 className="text-3xl font-bold mb-8">
//           Buruan Klaim <span className="text-[#0f172a]">Promonya!</span>
//         </h2>

//         {/* Promo Card */}
//         <div className="max-w-md">
//           <div className="relative bg-[#fefce8] border-2 border-dashed border-[#eab308]/40 rounded-3xl p-6 flex items-center gap-6 group hover:border-[#eab308] transition-all cursor-pointer overflow-hidden">
//             {/* Background Accent */}
//             <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#eab308]/5 rounded-full blur-3xl group-hover:bg-[#eab308]/10 transition-colors" />
            
//             {/* Icon Section */}
//             <div className="relative shrink-0 w-16 h-16 bg-[#fef9c3] rounded-2xl flex items-center justify-center text-[#854d0e] shadow-sm border border-[#fef08a]">
//               <div className="relative">
//                 <Truck size={32} strokeWidth={2.5} />
//                 <div className="absolute -top-1 -right-1 bg-[#854d0e] text-white text-[8px] font-black px-1 rounded uppercase tracking-tighter">
//                   Free
//                 </div>
//               </div>
//             </div>

//             {/* Content Section */}
//             <div className="flex flex-col">
//               <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#a16207] mb-1">
//                 {PromoVoucer.title }
//                </span>
//               <h3 className="text-2xl font-black text-[#4a3a35] leading-none mb-1.5">
//                 Gratis Ongkir
//               </h3>
//               <p className="text-sm font-medium text-[#a16207]/70">
//                 s/d {PromoVoucer.expiry_date}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );


// 1. Ambil array data secara penuh. Jika data kosong, fallback ke array kosong []
const promoVouchers: any[] = PromoVoucerData?.data || [];

return (
  <section className="bg-white font-['Be_Vietnam_Pro',sans-serif] text-[#4a3a35] py-12">
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Heading */}
      <h2 className="text-3xl font-bold mb-8">
        Buruan Klaim <span className="text-[#0f172a]">Promonya!</span>
      </h2>

      {/* Grid Container untuk menampung kartu-kartu promo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {promoVouchers.map((voucher: any, index: number) => (
          <div key={voucher.id || index} className="w-full">
            <div className="relative bg-[#fefce8] border-2 border-dashed border-[#eab308]/40 rounded-3xl p-6 flex items-center gap-6 group hover:border-[#eab308] transition-all cursor-pointer overflow-hidden">
              {/* Background Accent */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#eab308]/5 rounded-full blur-3xl group-hover:bg-[#eab308]/10 transition-colors" />
              
              {/* Icon Section */}
              <div className="relative shrink-0 w-16 h-16 bg-[#fef9c3] rounded-2xl flex items-center justify-center text-[#854d0e] shadow-sm border border-[#fef08a]">
                <div className="relative">
                  <Truck size={32} strokeWidth={2.5} />
                  <div className="absolute -top-1 -right-1 bg-[#854d0e] text-white text-[8px] font-black px-1 rounded uppercase tracking-tighter">
                    Free
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#a16207] mb-1">
                  {voucher.title}
                </span>
                <h3 className="text-2xl font-black text-[#4a3a35] leading-none mb-1.5">
                  Gratis Ongkir
                </h3>
                <p className="text-sm font-medium text-[#a16207]/70">
                  s/d {voucher.expiry_date}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
};

export default PromoVoucer;
