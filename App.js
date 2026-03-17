import React, { useState } from 'react';

// Mock Data - Representing Fabrilife-style products
const products = [
  { id: 1, name: "Premium Cotton T-Shirt", price: "750 BDT", image: "https://via.placeholder.com/300x400", category: "Men" },
  { id: 2, name: "Graphic Print Tee", price: "850 BDT", image: "https://via.placeholder.com/300x400", category: "Unisex" },
  { id: 3, name: "Minimalist Polo", price: "1200 BDT", image: "https://via.placeholder.com/300x400", category: "Men" },
  { id: 4, name: "Comfort Chinos", price: "1500 BDT", image: "https://via.placeholder.com/300x400", category: "Bottoms" },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* 1. Navigation Bar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm sticky top-0 z-50">
        <div className="text-2xl font-bold text-red-600 tracking-tighter">FABRI-CLONE</div>
        <div className="hidden md:flex space-x-8 font-medium text-gray-700">
          <a href="#" className="hover:text-red-600">MEN</a>
          <a href="#" className="hover:text-red-600">WOMEN</a>
          <a href="#" className="hover:text-red-600">KIDS</a>
          <a href="#" className="hover:text-red-600">OFFERS</a>
        </div>
        <div className="flex space-x-5 text-gray-600">
          <button className="hover:text-black">Search</button>
          <button className="hover:text-black">Cart (0)</button>
        </div>
      </nav>

      {/* 2. Hero Banner */}
      <header className="w-full h-[400px] bg-gray-200 flex items-center justify-center relative overflow-hidden">
        <div className="text-center z-10">
          <h1 className="text-5xl font-black text-gray-900 mb-4">NEW SUMMER ARRIVALS</h1>
          <button className="bg-black text-white px-8 py-3 font-bold hover:bg-red-600 transition">SHOP NOW</button>
        </div>
        {/* Placeholder for a big lifestyle image */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-300 to-transparent opacity-50"></div>
      </header>

      {/* 3. Product Grid */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-8 text-center uppercase tracking-widest">Featured Products</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden bg-gray-100 rounded-lg">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                />
                <button className="absolute bottom-0 w-full bg-black text-white py-2 translate-y-full group-hover:translate-y-0 transition">
                  Add to Cart
                </button>
              </div>
              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500 uppercase">{product.category}</p>
                <h3 className="font-semibold text-gray-800">{product.name}</h3>
                <p className="text-red-600 font-bold mt-1">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* 4. Footer */}
      <footer className="bg-white border-t py-10 text-center text-gray-500 text-sm">
        <p>&copy; 2026 Fabri-Clone Project. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
