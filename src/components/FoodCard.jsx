"use client";

import { useState } from "react";

export default function FoodCard({
  meal,
  index = 0,
  onAddToTray = () => console.log("TODO: Pass onAddToTray prop from page.js!"),
}) {
  const [justAdded, setJustAdded] = useState(false);

  const {
    name,
    category,
    price,
    prepTimeMins,
    rating,
    isAvailable,
    isSpicy,
    image,
    description,
    tags = [],
  } = meal || {};

  const handleAddClick = () => {
    if (!isAvailable) return;
    onAddToTray(meal);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 650);
  };

  return (
    <div
      style={{ animationDelay: `${Math.min(index * 45, 360)}ms` }}
      className="group animate-fade-in-up bg-white rounded-xl overflow-hidden flex flex-col justify-between border border-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div>
        <div className="h-48 bg-slate-100 relative overflow-hidden">
          {image && (
            <img
              src={image}
              alt={name}
              className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                isAvailable ? "group-hover:scale-105" : "grayscale-[35%]"
              }`}
            />
          )}

          {isSpicy && (
            <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
              Spicy
            </span>
          )}

          {isAvailable === false && (
            <div className="absolute inset-0 bg-slate-900/55 flex items-center justify-center">
              <span className="bg-gray-900/90 text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                Sold Out
              </span>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <span className="font-semibold text-orange-600 uppercase tracking-wide">
              {category}
            </span>
            <span>{prepTimeMins} mins</span>
          </div>

          <div className="flex justify-between items-start gap-2 mb-1">
            <h3 className="font-bold text-lg text-slate-800">{name}</h3>
            <span className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-1 rounded shrink-0">
              <svg
                className="w-3.5 h-3.5 fill-amber-500 text-amber-500"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {rating}
            </span>
          </div>

          <p className="text-sm text-slate-600 line-clamp-2 mb-3">
            {description}
          </p>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Price & Action Button */}
      <div className="p-4 pt-0 flex items-center justify-between mt-2">
        <div>
          <span className="font-extrabold text-lg text-slate-900">
            ₦{typeof price === "number" ? price.toLocaleString() : price}
          </span>
        </div>

        <button
          disabled={!isAvailable}
          onClick={handleAddClick}
          className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
            !isAvailable
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : justAdded
              ? "bg-green-600 text-white scale-95 cursor-pointer shadow-sm"
              : "bg-orange-600 hover:bg-orange-700 text-white cursor-pointer active:scale-95 hover:shadow-sm"
          }`}
        >
          {!isAvailable
            ? "Sold Out"
            : justAdded
            ? "✓ Added!"
            : "+ Add to Tray"}
        </button>
      </div>
    </div>
  );
}