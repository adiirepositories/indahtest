import React from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * IndahMall - Category Directory Footer
 * 
 * A high-fidelity category directory component based on the user's reference image.
 * Features a clean, multi-column layout for deep site navigation, styled with
 * the "Warm Petcare Modern" design system.
 */

const CategoryFooter = () => {
  const categories = [
    {
      title: "Komputer & Laptop",
      links: [
        "Networking", "Media Penyimpanan Data", "PC & Laptop Gaming", "Desktop & Mini PC",
        "Kabel & Adaptor", "Memory Card", "Laptop", "Komponen Laptop", "Monitor", "Software",
        "Aksesoris Komputer & Laptop", "Aksesoris PC Gaming", "Komponen Komputer"
      ]
    },
    {
      title: "Audio & Kamera",
      links: [
        "Cleaning Tools Kamera", "Frame, Album & Roll Film", "Kamera Digital", "Perangkat Keamanan",
        "Perangkat Elektronik Lainnya", "Video", "Aksesoris Kamera", "Lighting & Studio",
        "Drone & Aksesoris", "Lainnya", "Audio", "Kamera Analog", "Baterai & Charger Kamera",
        "Tas & Case Kamera", "Lensa & Aksesoris", "Kamera Pengintai"
      ]
    },
    {
      title: "Fashion Wanita",
      links: [
        "Atasan Wanita", "Bawahan Wanita", "Bridal", "Jam Tangan Wanita", "Beachwear Wanita",
        "Jeans & Denim Wanita", "Masker Kain", "Pakaian Adat Wanita", "Seragam Wanita",
        "Outerwear Wanita", "Dress", "Tas Wanita", "Baju Tidur Wanita", "Fashion Couple",
        "Perhiasan Wanita", "Setelan Wanita", "Batik Wanita", "Kebaya", "Aksesoris Wanita",
        "Masker Wanita", "Aksesoris Sepatu Wanita", "Pakaian Dalam Wanita", "Sepatu Wanita"
      ]
    },
    {
      title: "Property",
      links: ["Apartemen", "Kost", "Rumah", "Tanah", "Lainnya"]
    },
    {
      title: "Olahraga",
      links: [
        "Pakaian Olahraga Pria", "Sepatu Roda & Skateboard", "Sepeda", "Tenis Meja", "Tenis",
        "Lainnya", "Panahan", "Gym & Fitness", "Sepak Bola & Futsal", "Aksesoris Olahraga",
        "Yoga & Pilates", "Beladiri", "Golf", "Pakaian Olahraga Wanita", "Badminton", "Basket",
        "Alat Pancing", "Baseball", "Billiard", "Boxing", "Hiking & Camping", "Olahraga Air",
        "Perlengkapan Lari", "Voli"
      ]
    }
  ];

  return (
    <section className="bg-white font-['Be_Vietnam_Pro',sans-serif] text-[#4a3a35] py-16 border-t border-[#f0ebe7]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Brand/Promo Intro */}
       <div className="mb-12">
  <h2 className="text-xl font-bold mb-4">Nikmati Mudahnya Jual Beli di IndahMall</h2>
  <p className="text-sm text-[#8d7a74] leading-relaxed max-w-5xl text-justify">
    Selamat datang di IndahMall, marketplace khusus kebutuhan hewan kesayangan anda tanpa biaya admin yang memudahkan Anda bertransaksi dengan hemat dan efisien. Temukan berbagai produk mulai dari makanan, kesehatan, aksesoris, hingga grooming. IndahMall juga mendukung penjual dari berbagai kalangan, baik pemilik pet shop, dokter hewan, hingga UMKM kreatif lokal. Nikmati pengalaman belanja yang cepat, aman, dan bebas biaya admin melalui IndahMall. Tunggu apa lagi? Pindah ke IndahMall aja!
  </p>
</div>
        {/* Category Grid */}
        <div className="mb-10">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c88f7c] mb-6">Kategori</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {categories.map((cat, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#4a3a35]">
                  {cat.title}
                </h4>
                <ul className="flex flex-wrap gap-x-2 gap-y-1">
                  {cat.links.map((link, lIdx) => (
                    <li key={lIdx} className="flex items-center text-[11px] text-[#8d7a74] group">
                      <a href="#" className="hover:text-[#c88f7c] transition-colors">
                        {link}
                      </a>
                      {lIdx < cat.links.length - 1 && (
                        <span className="ml-2 text-[#ded9d4] pointer-events-none">|</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* View All Action */}
        <div className="pt-6 border-t border-[#f8f3ee]">
          <button className="flex items-center gap-1.5 text-[#c88f7c] font-bold text-sm hover:underline">
            Lihat Selengkapnya
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategoryFooter;