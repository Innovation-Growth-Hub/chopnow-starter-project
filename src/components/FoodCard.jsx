
export default function FoodCard({ meal, onAddToTray = () => {} }) {
  // Destructure meal properties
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
    tags
  } = meal;

  return (
    <div className="bg-white rounded-xl overflow-hidden flex flex-col justify-between transition hover:shadow-xs">
      <div>
        {/* Food Image */}
        <div className="h-48 bg-slate-100 relative">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />

          {/* Spicy Badge */}
          {isSpicy && (
            <span className="absolute top-3 left-3 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
              🌶️ Spicy
            </span>
          )}

          {/* Sold Out Badge */}
          {!isAvailable && (
            <span className="absolute top-3 right-3 bg-gray-700 text-white text-xs px-3 py-1 rounded-full">
              Sold Out
            </span>
          )}
        </div>

        {/* Card Content */}
        <div className="p-4">
          <span className="text-xs text-orange-600 font-semibold">
            {category}
          </span>

          <div className="flex justify-between items-start gap-2 mb-1">
            <h3 className="font-bold text-lg text-slate-800">
              {name}
            </h3>

            <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-1 rounded">
              ★ {rating}
            </span>
          </div>

          <p className="text-sm text-slate-600 line-clamp-2 mb-3">
            {description}
          </p>

          {/* Preparation Time */}
          <p className="text-sm text-slate-500 mb-3">
            ⏱ {prepTimeMins} mins
          </p>

          {/* Meal Tags */}
          <div className="flex flex-wrap gap-2">
           {(tags || []).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Price & Action Button */}
      <div className="p-4 pt-0 flex items-center justify-between mt-2">
        <span className="font-extrabold text-lg text-slate-900">
         ₦{(price || 0).toLocaleString()}
        </span>

        <button
          onClick={() => onAddToTray(meal)}
          disabled={!isAvailable}
          className={`text-white text-sm font-semibold px-4 py-2 rounded-lg transition ${
            isAvailable
              ? "bg-orange-600 hover:bg-orange-700 cursor-pointer"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {isAvailable ? "+ Add to Tray" : "Sold Out"}
        </button>
      </div>
    </div>
  );
}
