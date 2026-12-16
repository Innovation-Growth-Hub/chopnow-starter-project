"use client";

import React, { useState, useEffect } from "react";
import FoodCard from "@/components/FoodCard";
import OrderTray from "@/components/OrderTray";

const CATEGORIES = ["All", "Rice Dishes", "Swallow & Soups", "Local Delicacies", "Sides & Grills", "Drinks"];

export default function HomePage() {
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [trayItems, setTrayItems] = useState([]);

  // Load menu data from the local JSON "database"
useEffect(() => {
  async function loadMenu() {
    try {
      const response = await fetch("/menu.json");
      if (!response.ok)
        throw new Error(`Failed to load menu: ${response.status}`);
      const data = await response.json();
      setMeals(data);
    } catch (error) {
      console.error(error);
    }
  }

  loadMenu();
}, []);

  function handleAddToTray(meal) {
    setTrayItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === meal.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === meal.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...prevItems, { ...meal, quantity: 1 }];
    });
  }

  function handleUpdateQuantity(mealId, delta) {
    setTrayItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === mealId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleClearTray() {
    setTrayItems([]);
  }

  // Filter meals based on selected category and search query
  const filteredMeals = meals.filter((meal) => {
    const matchesCategory =
      selectedCategory === "All" || meal.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      meal.name.toLowerCase().includes(query) ||
      meal.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });


  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header / Navbar */}
      <header className="bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-orange-600 tracking-tight">
              ChopNow
            </h1>
          </div>

          {/* Search Input */}
          <div className="w-full sm:w-80">
            <input
              type="text"
              placeholder="Search jollof, abacha, zobo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 text-sm bg-gray-100 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none transition"
            />
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === category
                  ? "bg-orange-600 text-white"
                  : "bg-white text-gray-600 hover:border-orange-300"
              }`}
            >
              {category}     
            </button>
          ))} 
        </div>

        {/* 2-Column Grid: Menu List (Left) & Order Tray (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Menu Cards Grid (Takes 2 columns on desktop) */}
          <div className="lg:col-span-2">
            {filteredMeals.length === 0 ? (
              <div className="bg-white rounded-xl p-10 text-center text-slate-500">
                <p className="text-base font-semibold text-slate-700">
                  No meals found matching your search.
                </p>
                <p className="text-sm mt-2">
                  Try a different keyword or category (Abacha is always a good idea).
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredMeals.map((meal) => (
                  <FoodCard
                    key={meal.id}
                    meal={meal}
                    onAddToTray={handleAddToTray}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Order Summary Sidebar (Takes 1 column on desktop) */}
          <div className="lg:col-span-1">
            <OrderTray
              trayItems={trayItems}
              onUpdateQuantity={handleUpdateQuantity}
              onClearTray={handleClearTray}
            />
          </div>
        </div>
      </main>
    </div>
  );
}