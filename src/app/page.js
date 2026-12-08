"use client";

import React, { useState, useEffect, useMemo, useSyncExternalStore } from "react";
import FoodCard from "@/components/FoodCard";
import OrderTray from "@/components/OrderTray";

const CATEGORIES = ["All", "Rice Dishes", "Swallow & Soups", "Local Delicacies", "Sides & Grills", "Drinks"];
const TRAY_STORAGE_KEY = "chopnow_tray_items";
const TRAY_EVENT = "chopnow-tray-change";

function subscribeToTray(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(TRAY_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(TRAY_EVENT, callback);
  };
}

function getTraySnapshot() {
  try {
    return localStorage.getItem(TRAY_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getTrayServerSnapshot() {
  return "[]";
}

function saveTrayToStorage(items) {
  try {
    localStorage.setItem(TRAY_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(TRAY_EVENT));
  } catch (err) {
    console.error("Failed to save tray to localStorage:", err);
  }
}

export default function HomePage() {
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const trayJson = useSyncExternalStore(
    subscribeToTray,
    getTraySnapshot,
    getTrayServerSnapshot
  );

  const trayItems = useMemo(() => {
    try {
      const parsed = JSON.parse(trayJson);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [trayJson]);

  // Fetch data from '/menu.json' inside useEffect and save it to `meals` state
  useEffect(() => {
    fetch("/menu.json")
      .then((res) => res.json())
      .then((data) => setMeals(data))
      .catch((err) => console.error("Failed to load menu:", err));
  }, []);

  const handleAddToOrder = (meal) => {
    if (!meal?.isAvailable) return;
    const existingItem = trayItems.find((item) => item.id === meal.id);
    const nextItems = existingItem
      ? trayItems.map((item) =>
          item.id === meal.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      : [...trayItems, { ...meal, quantity: 1 }];
    saveTrayToStorage(nextItems);
  };

  const handleUpdateQuantity = (mealId, change) => {
    const nextItems = trayItems
      .map((item) =>
        item.id === mealId
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0);
    saveTrayToStorage(nextItems);
  };

  const handleClearTray = () => {
    saveTrayToStorage([]);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredMeals = meals.filter((meal) => {
    const matchesCategory =
      selectedCategory === "All" || meal.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      meal.name?.toLowerCase().includes(normalizedQuery) ||
      meal.description?.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const sortedMeals = [...filteredMeals].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "prep-asc") return a.prepTimeMins - b.prepTimeMins;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header / Navbar */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-100 sticky top-0 z-20 transition-shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-sanchez text-2xl font-normal text-orange-600 tracking-tight">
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
        {/* Category Filter Pills & Sort Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 cursor-pointer ${
                  selectedCategory === category
                    ? "bg-orange-600 text-white shadow-sm shadow-orange-600/25"
                    : "bg-white text-gray-600 hover:bg-orange-50 hover:text-orange-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="shrink-0">
            <label htmlFor="sort-meals" className="sr-only">
              Sort meals
            </label>
            <select
              id="sort-meals"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto px-4 py-2 text-sm font-medium bg-white border border-slate-200 rounded-xl text-slate-700 focus:border-orange-500 focus:outline-none cursor-pointer"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="prep-asc">Fastest Prep Time</option>
            </select>
          </div>
        </div>

        {/* 2-Column Grid: Menu List (Left) & Order Tray (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Menu Cards Grid (Takes 2 columns on desktop) */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {meals.length > 0 && sortedMeals.length === 0 ? (
              <div className="sm:col-span-2 animate-fade-in-up bg-white rounded-xl p-10 text-center text-slate-500">
                <p className="text-base font-medium text-slate-700">
                  No meals found matching your search. Try ordering Abacha instead!
                </p>
              </div>
            ) : (
              sortedMeals.map((meal, index) => (
                <FoodCard
                  key={meal.id}
                  meal={meal}
                  index={index}
                  onAddToTray={handleAddToOrder}
                />
              ))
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