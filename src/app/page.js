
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
  const [sortOption, setSortOption] = useState("default");
  const [hasLoadedTray, setHasLoadedTray] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [menuError, setMenuError] = useState("");

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        const savedTray = window.localStorage.getItem("chopnow-tray");
        if (savedTray) {
          const parsedTray = JSON.parse(savedTray);
          if (Array.isArray(parsedTray)) {
            setTrayItems(parsedTray);
          }
        }
      } catch {
        window.localStorage.removeItem("chopnow-tray");
      } finally {
        setHasLoadedTray(true);
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (hasLoadedTray) {
      window.localStorage.setItem("chopnow-tray", JSON.stringify(trayItems));
    }
  }, [trayItems, hasLoadedTray]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMenu() {
      try {
        const response = await fetch("/menu.json", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Menu request failed (${response.status}).`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Menu data is not in the expected format.");
        }
        setMeals(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setMenuError(error.message || "Unable to load the menu.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchMenu();
    return () => controller.abort();
  }, []);

  function handleAddToOrder(meal) {
    if (!meal.isAvailable) return;

    setTrayItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === meal.id);
      if (existingItem) {
        return currentItems.map((item) =>
          item.id === meal.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...currentItems, { ...meal, quantity: 1 }];
    });
  }

  function handleUpdateQuantity(mealId, change) {
    setTrayItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === mealId
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredMeals = meals.filter((meal) => {
    const matchesCategory =
      selectedCategory === "All" || meal.category === selectedCategory;
    const matchesSearch =
      !normalizedSearch ||
      meal.name.toLowerCase().includes(normalizedSearch) ||
      meal.description.toLowerCase().includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  const sortedMeals = [...filteredMeals].sort((firstMeal, secondMeal) => {
    if (sortOption === "price-low") return firstMeal.price - secondMeal.price;
    if (sortOption === "price-high") return secondMeal.price - firstMeal.price;
    if (sortOption === "fastest") return firstMeal.prepTimeMins - secondMeal.prepTimeMins;
    return 0;
  });

  const subtotal = trayItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const deliveryFee = trayItems.length > 0 ? 1000 : 0;
  const discount = subtotal >= 10000 ? subtotal * 0.1 : 0;
  const grandTotal = subtotal + deliveryFee - discount;

  function handleConfirmOrder() {
    setTrayItems([]);
    setIsCheckoutOpen(false);
  }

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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto">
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
          <select
            aria-label="Sort meals"
            value={sortOption}
            onChange={(event) => setSortOption(event.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-orange-500"
          >
            <option value="default">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="fastest">Fastest Prep Time</option>
          </select>
        </div>

        {/* 2-Column Grid: Menu List (Left) & Order Tray (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Menu Cards Grid (Takes 2 columns on desktop) */}
          <div className="lg:col-span-2">
            {isLoading ? (
              <p className="rounded-xl bg-white p-8 text-center text-slate-600">
                Loading the menu...
              </p>
            ) : menuError ? (
              <p role="alert" className="rounded-xl bg-white p-8 text-center text-red-700">
                Could not load the menu: {menuError}
              </p>
            ) : sortedMeals.length === 0 ? (
              <p className="rounded-xl bg-white p-8 text-center text-slate-600">
                No meals found matching your search. Try ordering Abacha instead!
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {sortedMeals.map((meal) => (
                  <FoodCard
                    key={meal.id}
                    meal={meal}
                    onAddToTray={handleAddToOrder}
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
              onClearTray={() => setTrayItems([])}
              onCheckout={() => setIsCheckoutOpen(true)}
            />
          </div>
        </div>
      </main>

      {isCheckoutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-green-600">Order ready</p>
                <h2 id="checkout-title" className="text-2xl font-extrabold text-slate-900">
                  Order Receipt
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close checkout"
                onClick={() => setIsCheckoutOpen(false)}
                className="rounded-full px-2 py-1 text-xl text-slate-500 hover:bg-slate-100"
              >
                ×
              </button>
            </div>

            <div className="max-h-48 space-y-2 overflow-y-auto rounded-lg bg-slate-50 p-3">
              {trayItems.map((item) => (
                <div key={item.id} className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-700">
                    {item.quantity} × {item.name}
                  </span>
                  <span className="font-semibold text-slate-900">
                    ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₦{subtotal.toLocaleString("en-NG")}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span>₦{deliveryFee.toLocaleString("en-NG")}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₦{discount.toLocaleString("en-NG")}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-extrabold text-slate-900">
                <span>Total</span>
                <span>₦{grandTotal.toLocaleString("en-NG")}</span>
              </div>
            </div>

            <p className="mt-4 rounded-lg bg-orange-50 p-3 text-sm text-orange-800">
              Estimated delivery: 30–45 minutes
            </p>
            <button
              type="button"
              onClick={handleConfirmOrder}
              className="mt-5 w-full rounded-lg bg-green-600 py-3 font-bold text-white hover:bg-green-700"
            >
              Confirm Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}