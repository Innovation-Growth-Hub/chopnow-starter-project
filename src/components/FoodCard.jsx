export default function FoodCard({
  meal,
  onAddToTray = () => console.log("TODO: Pass onAddToTray prop from page.js!"),
}) {
  return (
    <div className="bg-white rounded-xl overflow-hidden flex flex-col justify-between transition hover:shadow-xs">
      <div>
        <div className="h-48 bg-slate-100 relative">
          <img
            src={meal.image}
            alt={meal.name}
            className="w-full h-full object-cover"
          />
          {meal.isSpicy && (
            <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow">
              🌶️ Spicy
            </span>
          )}
        </div>

        <div className="p-4">
          <div className="flex justify-between items-start gap-2 mb-1">
            <h3 className="font-bold text-lg text-slate-800">{meal.name}</h3>
            <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-1 rounded">
              ★ {meal.rating}
            </span>
          </div>

          <p className="text-xs font-semibold text-orange-600 mb-1">
            {meal.category}
          </p>

          <p className="text-sm text-slate-600 line-clamp-2 mb-3">
            {meal.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {meal.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            Ready in {meal.prepTimeMins} mins
          </p>
        </div>
      </div>

      <div className="p-4 pt-0 flex items-center justify-between mt-2">
        <div>
          <span className="font-extrabold text-lg text-slate-900">
            ₦{meal.price.toLocaleString()}
          </span>
        </div>

        <button
          onClick={() => onAddToTray(meal)}
          disabled={!meal.isAvailable}
          className={`text-sm font-semibold px-4 py-2 rounded-lg transition ${
            meal.isAvailable
              ? "bg-orange-600 hover:bg-orange-700 text-white cursor-pointer"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {meal.isAvailable ? "+ Add to Tray" : "Sold Out"}
        </button>
      </div>
    </div>
  );
}
