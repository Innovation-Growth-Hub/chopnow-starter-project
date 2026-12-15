
"use client";

import React, { useState, useEffect } from "react";
import FoodCard from "@/components/FoodCard";
import OrderTray from "@/components/OrderTray";

const CATEGORIES = [
  "All",
  "Rice Dishes",
  "Swallow & Soups",
  "Local Delicacies",
  "Sides & Grills",
  "Drinks",
];

export default function HomePage() {
  // State management
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [trayItems, setTrayItems] = useState([]);

  // Fetch food menu
  useEffect(() => {
    fetch("/menu.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch menu");
        }
        return response.json();
      })
      .then((data) => {
        setMeals(data);
      })
      .catch((error) => {
        console.error("Error loading meals:", error);
      });
  }, []);

  // Add meal to order tray
  const handleAddToOrder = (meal) => {
    setTrayItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.name === meal.name
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.name === meal.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentItems, { ...meal, quantity: 1 }];
    });
  };
     

  const handleUpdateQuantity = (mealName, change) => {
    setTrayItems((currentItems) =>
      currentItems
        .map((item) =>
          item.name === mealName
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (mealName) => {
    setTrayItems((currentItems) =>
      currentItems.filter((item) => item.name !== mealName)
    );
  };

  const handleClearTray = () => {
    setTrayItems([]);
  };



  // Category filtering and search
  const filteredMeals = meals.filter((meal) => {
    const matchesCategory =
      selectedCategory === "All" ||
      meal.category === selectedCategory;

    const searchTerm = searchQuery.toLowerCase();

    const matchesSearch =
      meal.name.toLowerCase().includes(searchTerm) ||
      meal.description.toLowerCase().includes(searchTerm);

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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Category Filter */}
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

        {/* Menu and Order Tray */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Menu Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">

            {filteredMeals.length > 0 ? (
              filteredMeals.map((meal) => (
                <FoodCard
                  key={meal.id || meal.name}
                  meal={meal}
                  onAddToTray={handleAddToOrder}
                />
                
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <h3 className="text-xl font-bold text-gray-700">
                  No meals found!
                </h3>

                <p className="text-gray-500 mt-2">
                  No meals found matching your search.
                  Try ordering Abacha instead!
                </p>
              </div>
            )}

          </div>

          {/* Order Tray */}
          <div className="lg:col-span-1">
            <OrderTray
              trayItems={trayItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearTray={handleClearTray}
            />
          </div>

        </div>
      </main>
    </div>
  );
}