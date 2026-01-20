"use client";

import React, { useState } from "react";
import { 
  Search, 
  ShoppingBag, 
  Clock, 
  Star, 
  ChevronRight, 
  MapPin, 
  Filter,
  Plus,
  Minus,
  Zap,
  UtensilsCrossed,
  Bike
} from "lucide-react";
import { cn } from "@/lib/utils";

const HOTEL_NAME = "Royal Indian Flavours";

const MENU_ITEMS = [
  { id: 1, name: "Idli", price: 40, category: "Veg", type: "Breakfast", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=400", rating: 4.5 },
  { id: 2, name: "Masala Dosa", price: 60, category: "Veg", type: "Breakfast", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&q=80&w=400", rating: 4.8 },
  { id: 3, name: "Veg Meals", price: 120, category: "Veg", type: "Lunch", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400", rating: 4.2 },
  { id: 4, name: "Paneer Butter Masala", price: 150, category: "Veg", type: "Dinner", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=400", rating: 4.7 },
  { id: 5, name: "Veg Biryani", price: 140, category: "Veg", type: "Lunch", image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=400", rating: 4.4 },
  { id: 6, name: "Chicken Biryani", price: 180, category: "Non-Veg", type: "Lunch", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=400", rating: 4.9 },
  { id: 7, name: "Mutton Biryani", price: 250, category: "Non-Veg", type: "Dinner", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=400", rating: 4.8 },
  { id: 8, name: "Chicken Curry", price: 160, category: "Non-Veg", type: "Dinner", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=400", rating: 4.6 },
  { id: 9, name: "Fish Fry", price: 170, category: "Non-Veg", type: "Dinner", image: "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?auto=format&fit=crop&q=80&w=400", rating: 4.5 },
];

const OFFERS = [
  { id: 1, title: "Flat 20% OFF", desc: "On your first order", code: "WELCOME20", color: "bg-orange-500" },
  { id: 2, title: "Free Delivery", desc: "On orders above ₹299", code: "FREEDEL", color: "bg-emerald-500" },
  { id: 3, title: "Combo Meals", desc: "Starting at ₹199", code: "COMBO199", color: "bg-blue-500" },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<Record<number, number>>({});

  const addToCart = (id: number) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) newCart[id]--;
      else delete newCart[id];
      return newCart;
    });
  };

  const filteredItems = activeCategory === "All" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory || item.type === activeCategory);

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-24 relative shadow-2xl">
      {/* Header */}
      <header className="p-6 bg-white sticky top-0 z-10 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-orange-100 p-2 rounded-full">
              <MapPin className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Deliver to</p>
              <p className="text-sm font-bold flex items-center">
                Home / Office <ChevronRight className="w-4 h-4 ml-1" />
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gray-100 p-2 rounded-full">
              <ShoppingBag className="w-6 h-6 text-gray-700" />
            </div>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search for biryani, dosa..." 
            className="w-full bg-gray-100 border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
          />
        </div>
      </header>

      {/* Hero / Offers */}
      <section className="px-6 py-4 overflow-x-auto flex gap-4 no-scrollbar">
        {OFFERS.map((offer) => (
          <div key={offer.id} className={cn("min-w-[280px] p-4 rounded-2xl text-white flex justify-between items-center", offer.color)}>
            <div>
              <h3 className="text-xl font-bold">{offer.title}</h3>
              <p className="text-sm opacity-90">{offer.desc}</p>
              <div className="mt-2 bg-white/20 inline-block px-2 py-1 rounded text-[10px] font-mono">
                USE: {offer.code}
              </div>
            </div>
            <Zap className="w-12 h-12 opacity-20" />
          </div>
        ))}
      </section>

      {/* Categories */}
      <section className="px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">Categories</h2>
          <Filter className="w-5 h-5 text-gray-400" />
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar">
          {["All", "Veg", "Non-Veg", "Breakfast", "Lunch", "Dinner"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                activeCategory === cat 
                  ? "bg-orange-600 text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-100"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Restaurant Info */}
      <section className="px-6 py-2">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-xl font-black text-gray-900">{HOTEL_NAME}</h1>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                <UtensilsCrossed className="w-3 h-3" /> Veg & Non-Veg • Indian
              </p>
            </div>
            <div className="bg-green-50 px-2 py-1 rounded flex items-center gap-1">
              <Star className="w-3 h-3 text-green-600 fill-green-600" />
              <span className="text-xs font-bold text-green-700">4.5</span>
            </div>
          </div>
          <div className="flex gap-4 mt-4 pt-4 border-t border-gray-50">
            <div className="flex items-center gap-1 text-xs text-gray-600">
              <Clock className="w-3 h-3 text-orange-500" /> 25-30 mins
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-600">
              <Bike className="w-3 h-3 text-orange-500" /> Free Delivery
            </div>
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="px-6 py-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Popular Dishes</h2>
        <div className="grid grid-cols-1 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white p-3 rounded-2xl shadow-sm border border-gray-50 group">
              <div className="relative w-28 h-28 flex-shrink-0">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className={cn(
                  "absolute top-2 left-2 w-4 h-4 border-2 flex items-center justify-center rounded-sm bg-white",
                  item.category === "Veg" ? "border-green-600" : "border-red-600"
                )}>
                  <div className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    item.category === "Veg" ? "bg-green-600" : "bg-red-600"
                  )} />
                </div>
              </div>
              <div className="flex-grow flex flex-col justify-between py-1">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-800">{item.name}</h3>
                    <div className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-orange-400 fill-orange-400" />
                      <span className="text-[10px] font-bold text-gray-500">{item.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{item.type} Special</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black text-gray-900">₹{item.price}</span>
                  {cart[item.id] ? (
                    <div className="flex items-center gap-3 bg-orange-600 text-white px-2 py-1 rounded-lg shadow-sm">
                      <button onClick={() => removeFromCart(item.id)} className="p-0.5 hover:bg-white/20 rounded">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-bold min-w-[12px] text-center">{cart[item.id]}</span>
                      <button onClick={() => addToCart(item.id)} className="p-0.5 hover:bg-white/20 rounded">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => addToCart(item.id)}
                      className="bg-white border border-orange-200 text-orange-600 px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-orange-50 transition-colors shadow-sm"
                    >
                      ADD
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Navigation / Checkout Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-[380px] bg-orange-600 text-white p-4 rounded-2xl shadow-2xl flex justify-between items-center z-20 animate-in fade-in slide-in-from-bottom-4">
          <div>
            <p className="text-[10px] uppercase tracking-wider opacity-80 font-bold">{cartCount} Items Added</p>
            <p className="text-lg font-black">
              ₹{Object.entries(cart).reduce((total, [id, qty]) => {
                const item = MENU_ITEMS.find(m => m.id === parseInt(id));
                return total + (item?.price || 0) * qty;
              }, 0)}
            </p>
          </div>
          <button className="bg-white text-orange-600 px-6 py-2 rounded-xl font-black text-sm flex items-center gap-2 shadow-lg active:scale-95 transition-transform">
            VIEW CART <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Tab Bar (Mobile Style) */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-8 py-3 flex justify-between items-center z-10">
        <div className="flex flex-col items-center gap-1 text-orange-600">
          <UtensilsCrossed className="w-6 h-6" />
          <span className="text-[10px] font-bold">Menu</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <Search className="w-6 h-6" />
          <span className="text-[10px] font-medium">Search</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <ShoppingBag className="w-6 h-6" />
          <span className="text-[10px] font-medium">Orders</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <div className="w-6 h-6 rounded-full bg-gray-200" />
          <span className="text-[10px] font-medium">Profile</span>
        </div>
      </nav>
    </div>
  );
}
