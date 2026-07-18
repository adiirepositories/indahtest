import React from "react";
import { Search, ShoppingCart, User, Store, ChevronDown } from "lucide-react";

/**
 * IndahMall - Top Navigation Bar
 *
 * A high-fidelity Next.js + Tailwind CSS component based on the provided reference.
 * Features a dual-layer header with utility links, a powerful search bar,
 * and clear call-to-actions for the IndahMall ecosystem.
 */

const TopNavBar = () => {
  return (
    <header className="sticky top-0 z-50 w-full font-['Be_Vietnam_Pro',sans-serif] bg-white border-b border-[#f0ebe7]">
      <div className="md:hidden">
        <div className="bg-[#fef8f3]  ">
          <div className="max-w-7xl mx-auto px-6 py-2 flex justify-end gap-6">
            <a
              href="#"
              className="text-[11px] font-medium text-[#8d7a74] hover:text-[#34c388] transition-colors"
            >
              IndahMall Classified
            </a>
            <a
              href="#"
              className="text-[11px] font-medium text-[#8d7a74] hover:text-[#34c388] transition-colors"
            >
              Jual di IndahMall
            </a>
            <a
              href="#"
              className="text-[11px] font-medium text-[#8d7a74] hover:text-[#34c388] transition-colors"
            >
              Artikel
            </a>
          </div>
        </div>

        {/* Top Row */}
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            {/* <div className="w-8 h-8 rounded-lg bg-[#34c388] flex items-center justify-center text-white font-bold"> */}
            <svg
              viewBox="0 0 463.59 463.59"
              className="w-5 h-5 text-[#34c388]"
              fill="#000000"
              aria-hidden="true"
            >
              <g>
                <g>
                  <path
                    d="M26.775,52.02h201.96c14.364,0,26.01-11.646,26.01-26.01S243.099,0,228.735,0H26.775C12.411,0,0.765,11.646,0.765,26.01
			S12.411,52.02,26.775,52.02z"
                  />
                  <path
                    d="M26.775,186.66h361.08c14.363,0,26.01-11.646,26.01-26.01c0-14.364-11.646-26.01-26.01-26.01H26.775
			c-14.364,0-26.01,11.646-26.01,26.01C0.765,175.014,12.411,186.66,26.775,186.66z"
                  />
                  <path
                    d="M26.775,321.3h312.121c14.363,0,26.01-11.646,26.01-26.01c0-14.363-11.646-26.01-26.01-26.01H26.775
			c-14.364,0-26.01,11.646-26.01,26.01C0.765,309.654,12.411,321.3,26.775,321.3z"
                  />
                  <path
                    d="M436.815,411.57H26.775c-14.364,0-26.01,11.646-26.01,26.01c0,14.364,11.646,26.01,26.01,26.01h410.041
			c14.363,0,26.01-11.646,26.01-26.01C462.825,423.217,451.179,411.57,436.815,411.57z"
                  />
                </g>
              </g>
            </svg>
            {/* </div> */}
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-[#34c388]"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="4" height="16" rx="1" />
              <rect x="10" y="4" width="4" height="7" rx="1" />
              <rect x="10" y="13" width="4" height="7" rx="1" />
              <rect x="17" y="4" width="4" height="16" rx="1" />
            </svg>
            <span className="text-xl font-bold text-[#34c388]">IndahMall</span>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative">
              <ShoppingCart size={22} />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#34c388] text-white text-[10px] flex items-center justify-center">
                0
              </span>
            </button>

            {/* Login */}
            <button className="px-6 py-2.5 border-2 border-[#f0ebe7] text-[#34c388] font-bold rounded-xl text-sm hover:border-[#34c388] hover:text-[#34c388] transition-all flex items-center gap-2">
              <User size={18} />
              Masuk
            </button>

            {/* Register/Sell */}
            <button className="px-6 py-2.5 bg-[#34c388] text-white font-bold rounded-xl text-sm hover:bg-[#5a4239] transition-all shadow-lg shadow-[#6b4f44]/10 flex items-center gap-2">
              <Store size={18} />
              Mulai Jualan
            </button>
          </div>
        </div>

        {/* Search */}

        <div className="px-4 pb-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari di IndahMall..."
              className="    text-[#2E7D32]
w-full px-5 py-2.5 bg-white border-2 border-[#f8f3ee] rounded-xl outline-none focus:border-[#34c388] transition-all text-sm placeholder:text-[#34c388]"
            />

            <button className="absolute right-1 top-1 bottom-1 w-10 rounded-lg bg-[#34c388] text-white flex items-center justify-center">
              <Search size={18} />
            </button>
          </div>

          <div className="bg-[#fefce8]">
            <div className="max-w-7xl mx-auto flex justify-center gap-8 text-[11px] font-semibold text-[#854d0e]">
              <span className="flex items-center gap-1.5 cursor-pointer hover:underline">
                🐾 Transaksimu jadi lebih berarti di IndahMall!
              </span>
              <span className="flex items-center gap-1.5 cursor-pointer hover:underline">
                🤝 Ayo Bantu UMKM Lokal
              </span>
              <span className="flex items-center gap-1.5 cursor-pointer hover:underline">
                🛡️ Transaksi Dijamin Aman
              </span>
              <span className="flex items-center gap-1.5 cursor-pointer hover:underline">
                ✨ Harga Terbaik Buat Kamu
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        {/* Top Utility */}

        <div className="bg-[#fef8f3]  ">
          <div className="max-w-7xl mx-auto px-6 py-2 flex justify-end gap-6">
            <a
              href="#"
              className="text-[11px] font-medium text-[#8d7a74] hover:text-[#34c388] transition-colors"
            >
              IndahMall Classified
            </a>
            <a
              href="#"
              className="text-[11px] font-medium text-[#8d7a74] hover:text-[#34c388] transition-colors"
            >
              Jual di IndahMall
            </a>
            <a
              href="#"
              className="text-[11px] font-medium text-[#8d7a74] hover:text-[#34c388] transition-colors"
            >
              Artikel
            </a>
          </div>
        </div>

        {/* Main */}

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            {/* <div className="w-8 h-8 bg-[#34c388] squared-lg flex items-center justify-center text-white">
            <span className="font-bold text-xl">i</span>
          </div> */}

            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-[#34c388]"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="4" height="16" rx="1" />
              <rect x="10" y="4" width="4" height="7" rx="1" />
              <rect x="10" y="13" width="4" height="7" rx="1" />
              <rect x="17" y="4" width="4" height="16" rx="1" />
            </svg>

            <span className="text-2xl font-bold tracking-tight text-[#34c388]">
              IndahMall
            </span>
          </div>

          {/* Search Section */}
          <div className="flex-1 flex items-center gap-2 max-w-3xl">
            {/* Category Dropdown */}
            <button className="flex items-center gap-2 px-4 py-2.5 bg-[#f8f3ee] border border-[#ded9d4] rounded-xl text-sm font-medium text-[#4a3a35] hover:bg-[#f0ebe7] transition-all shrink-0">
              Semua Kategori
              <ChevronDown size={16} className="text-[#8d7a74]" />
            </button>

            {/* Search Input */}
            <div className="relative flex-1 group">
              <input
                type="text"
                placeholder="Cari di IndahMall..."
                className="w-full px-5 py-2.5 bg-white border-2 border-[#f8f3ee] rounded-xl outline-none focus:border-[#34c388] transition-all text-sm placeholder:text-[#ded9d4]"
              />
              <button className="absolute right-1 top-1 bottom-1 px-4 bg-[#34c388] text-white rounded-lg hover:bg-[#b07d6c] transition-colors shadow-sm">
                <Search size={18} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Cart */}
            <button className="p-2.5 text-[#4a3a35] hover:bg-[#f8f3ee] rounded-xl transition-colors relative">
              <ShoppingCart size={22} />
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#34c388] text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                0
              </span>
            </button>

            <div className="h-8 w-[1px] bg-[#f0ebe7] mx-1" />

            {/* Login */}
            <button className="px-6 py-2.5 border-2 border-[#f0ebe7] text-[#4a3a35] font-bold rounded-xl text-sm hover:border-[#34c388] hover:text-[#34c388] transition-all flex items-center gap-2">
              <User size={18} />
              Masuk
            </button>

            {/* Register/Sell */}
            <button className="px-6 py-2.5 bg-[#34c388] text-white font-bold rounded-xl text-sm hover:bg-[#5a4239] transition-all shadow-lg shadow-[#6b4f44]/10 flex items-center gap-2">
              <Store size={18} />
              Mulai Jualan
            </button>
          </div>
        </div>

        {/* Promo */}

        <div className="bg-[#fefce8]">
          <div className="max-w-7xl mx-auto flex justify-center gap-8 text-[11px] font-semibold text-[#854d0e]">
            <span className="flex items-center gap-1.5 cursor-pointer hover:underline">
              🐾 Transaksimu jadi lebih berarti di IndahMall!
            </span>
            <span className="flex items-center gap-1.5 cursor-pointer hover:underline">
              🤝 Ayo Bantu UMKM Lokal
            </span>
            <span className="flex items-center gap-1.5 cursor-pointer hover:underline">
              🛡️ Transaksi Dijamin Aman
            </span>
            <span className="flex items-center gap-1.5 cursor-pointer hover:underline">
              ✨ Harga Terbaik Buat Kamu
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavBar;

// import React from 'react';
// import {
//   Search,
//   ShoppingCart,
//   User,
//   ChevronDown,
//   Store
// } from 'lucide-react';

// /**
//  * MeowSpace - Desktop Navigation Bar (Next.js + Tailwind CSS)
//  *
//  * A high-fidelity navigation component featuring a multi-layered hierarchy:
//  * 1. Utility Top Bar: For secondary links like Classifieds and Articles.
//  * 2. Main Navigation: Logo, Category-integrated Search, and core CTA actions.
//  * 3. Trust Bar: A promotional ticker highlighting service guarantees.
//  *
//  * Styled with the "Warm Petcare Modern" design system.
//  */

// const TopNavBar = () => {
//   return (
//     <header className="w-full font-['Be_Vietnam_Pro',sans-serif] bg-white border-b border-[#f0ebe7] sticky top-0 z-50">
//       {/* 1. Utility Top Bar */}
//       <div className="bg-[#fef8f3] border-b border-[#f0ebe7] py-2 px-6">
//         <div className="max-w-7xl mx-auto flex justify-end gap-6">
//           <a href="#" className="text-[11px] font-medium text-[#8d7a74] hover:text-[#c88f7c] transition-colors">MeowSpace Classified</a>
//           <a href="#" className="text-[11px] font-medium text-[#8d7a74] hover:text-[#c88f7c] transition-colors">Jual di MeowSpace</a>
//           <a href="#" className="text-[11px] font-medium text-[#8d7a74] hover:text-[#c88f7c] transition-colors">Articles</a>
//         </div>
//       </div>

//       {/* 2. Main Header Section */}
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-8">
//         {/* Brand Logo */}
//         <div className="flex items-center gap-2 shrink-0 cursor-pointer">
//           <div className="w-9 h-9 bg-[#c88f7c] rounded-xl flex items-center justify-center text-white shadow-sm">
//             <span className="font-bold text-xl">m</span>
//           </div>
//           <span className="text-2xl font-bold tracking-tight text-[#4a3a35]">MeowSpace</span>
//         </div>

//         {/* Integrated Search Hub */}
//         <div className="flex-1 flex items-center gap-0 max-w-3xl">
//           {/* Category Selector */}
//           <button className="flex items-center gap-2 px-5 py-3 bg-[#f8f3ee] border border-[#ded9d4] border-r-0 rounded-l-2xl text-sm font-bold text-[#4a3a35] hover:bg-[#f0ebe7] transition-all shrink-0">
//             All Categories
//             <ChevronDown size={16} className="text-[#8d7a74]" />
//           </button>

//           {/* Search Input Field */}
//           <div className="relative flex-1 group">
//             <input
//               type="text"
//               placeholder="Search for food, toys, or cats..."
//               className="w-full px-6 py-3 bg-white border border-[#ded9d4] rounded-r-2xl outline-none focus:border-[#c88f7c] focus:ring-4 focus:ring-[#c88f7c]/5 transition-all text-sm placeholder:text-[#ded9d4]"
//             />
//             <button className="absolute right-1.5 top-1.5 bottom-1.5 px-5 bg-[#c88f7c] text-white rounded-xl hover:bg-[#b07d6c] transition-all shadow-md shadow-[#c88f7c]/20 flex items-center justify-center">
//               <Search size={20} />
//             </button>
//           </div>
//         </div>

//         {/* Global Actions */}
//         <div className="flex items-center gap-5 shrink-0">
//           {/* Cart Interaction */}
//           <button className="p-2.5 text-[#4a3a35] hover:bg-[#f8f3ee] rounded-xl transition-colors relative group">
//             <ShoppingCart size={24} className="group-hover:scale-110 transition-transform" />
//             <span className="absolute top-1 right-1 w-5 h-5 bg-[#c88f7c] text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm">3</span>
//           </button>

//           <div className="h-8 w-[1px] bg-[#f0ebe7]" />

//           {/* Auth Entry */}
//           <button className="px-5 py-2.5 text-[#4a3a35] font-bold rounded-xl text-sm hover:text-[#c88f7c] transition-all flex items-center gap-2">
//             <User size={20} />
//             Login
//           </button>

//           {/* Merchant CTA */}
//           <button className="px-6 py-3 bg-[#6b4f44] text-white font-bold rounded-2xl text-sm hover:bg-[#5a4239] transition-all shadow-lg shadow-[#6b4f44]/20 active:scale-95 flex items-center gap-2">
//             <Store size={18} />
//             Start Selling
//           </button>
//         </div>
//       </div>

//       {/* 3. Promotional Trust Bar */}
//       <div className="bg-[#fefce8] py-2.5 px-6 border-t border-[#fef08a]/50">
//         <div className="max-w-7xl mx-auto flex justify-between text-[11px] font-bold text-[#854d0e]">
//           <span className="flex items-center gap-2 cursor-pointer hover:underline">
//             🐾 Your transaction matters at MeowSpace!
//           </span>
//           <span className="flex items-center gap-2 cursor-pointer hover:underline">
//             🤝 Support Local UMKM
//           </span>
//           <span className="flex items-center gap-2 cursor-pointer hover:underline">
//             🛡️ Safe Transactions Guaranteed
//           </span>
//           <span className="flex items-center gap-2 cursor-pointer hover:underline">
//             ✨ Best Price for Your Paw-friends
//           </span>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default TopNavBar;
