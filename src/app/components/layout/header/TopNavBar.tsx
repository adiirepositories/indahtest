import React from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Store,
  ChevronDown
} from 'lucide-react';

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
      {/* Top Utility Bar */}
      <div className="bg-[#fef8f3] border-b border-[#f0ebe7] py-2 px-6">
        <div className="max-w-7xl mx-auto flex justify-end gap-6">
          <a href="#" className="text-[11px] font-medium text-[#8d7a74] hover:text-[#34c388] transition-colors">IndahMall Classified</a>
          <a href="#" className="text-[11px] font-medium text-[#8d7a74] hover:text-[#34c388] transition-colors">Jual di IndahMall</a>
          <a href="#" className="text-[11px] font-medium text-[#8d7a74] hover:text-[#34c388] transition-colors">Artikel</a>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-[#34c388] squared-lg flex items-center justify-center text-white">
            <span className="font-bold text-xl">i</span>
          </div>
          <span className="text-2xl font-bold tracking-tight text-[#34c388]">IndahMall</span>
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
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#34c388] text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">0</span>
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

      {/* Quick Promos Bar */}
      <div className="bg-[#fefce8] py-2.5 px-6">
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
    </header>
  );
};

export default TopNavBar;
