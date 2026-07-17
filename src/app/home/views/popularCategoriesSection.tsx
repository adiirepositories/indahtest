import React from 'react';

/**
 * MeowSpace - Popular Categories Section
 * 
 * A high-fidelity Next.js + Tailwind CSS component based on the provided reference.
 * Features a responsive grid of category cards with a gentle zoom-on-hover effect,
 * integrated into the MeowSpace "Warm Petcare Modern" ecosystem.
 */

const PopularCategoriesSection = () => {
  const categories = [
    { name: "N-Cool Series", image: "https://www.nitori.co.id/cdn/shop/files/Categories_ICON-09_208x208.jpg?v=1716867903" },
    { name: "Mattresses", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=400&auto=format&fit=crop" },
    { name: "Kitchenware", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=400&auto=format&fit=crop" },
    { name: "Useful Tools", image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=400&auto=format&fit=crop" },
    { name: "Laundry & Cleaning", image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=400&auto=format&fit=crop" },
    { name: "Trolleys & Wagons", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=400&auto=format&fit=crop" },
    { name: "Flat Pack Furnitures", image: "https://www.nitori.co.id/cdn/shop/files/Flat_Pack_467a4d8e-68c7-4cc7-934a-51208d4348b3_208x208.png?v=1716797626"},
    { name: "Electronics", image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=400&auto=format&fit=crop" },
    { name: "Display Racks", image: "https://www.nitori.co.id/cdn/shop/files/Categories_ICON-01_208x208.jpg?v=1716796307"},
    { name: "Green Home", image: "https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=400&auto=format&fit=crop" },
    { name: "Kids & Babies", image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?q=80&w=400&auto=format&fit=crop" },
    { name: "Furkids", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&auto=format&fit=crop" }
  ];

  return (
    <section className="bg-white font-['Be_Vietnam_Pro',sans-serif] text-[#4a3a35] py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[#1e293b]">Popular Categories</h2>
          <div className="w-24 h-1 bg-[#c88f7c] mx-auto mt-4 rounded-full opacity-30" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-10">
          {categories.map((category, idx) => (
            <div key={idx} className="group cursor-pointer flex flex-col items-center">
              {/* Image Container with Zoom Effect */}
              <div className="relative w-full aspect-square bg-[#f8f3ee] rounded-2xl overflow-hidden mb-4 shadow-sm border border-[#f0ebe7] transition-all duration-300 group-hover:shadow-md group-hover:border-[#c88f7c]/30">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
                
                {/* Subtle Overlay on Hover */}
                <div className="absolute inset-0 bg-[#c88f7c]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Category Name */}
              <h3 className="text-sm font-bold text-center text-[#4a3a35] transition-colors duration-300 group-hover:text-[#c88f7c] px-2 leading-tight">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCategoriesSection;