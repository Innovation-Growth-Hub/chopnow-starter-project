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

  useEffect(() => {
    fetch("/menu.json")
      .then((response) => response.json())
      .then((data) => setMeals(data))
      .catch((error) => console.log("data:", error));
  }, []);

  const handleAddToOrder = (meal) => {
    setTrayItems((prev) => {
      const existing = prev.find((item) => item.id === meal.id);
      if (existing) {
        return prev.map((item) =>
          item.id === meal.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...meal, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (mealId, change) => {
    setTrayItems((prev) => {
      return prev
        .map((item) =>
          item.id === mealId ? { ...item, quantity: item.quantity + change } : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const handleClearTray = () => {
    setTrayItems([]);
  };

  const filteredMeals = meals.filter((meal) => {
    const matchesCategory = selectedCategory === "All" || meal.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      meal.name.toLowerCase().includes(query) ||
      meal.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-orange-600 tracking-tight">
              ChopNow
            </h1>
          </div>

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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredMeals.length === 0 ? (
              <div className="col-span-full text-center py-12 text-slate-500">
                <p className="text-lg font-semibold">No meals found matching your search.</p>
                <p className="text-sm mt-2">Try ordering Abacha instead!</p>
              </div>
            ) : (
              filteredMeals.map((meal) => (
                <FoodCard key={meal.id} meal={meal} onAddToTray={handleAddToOrder} />
              ))
            )}
          </div>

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
