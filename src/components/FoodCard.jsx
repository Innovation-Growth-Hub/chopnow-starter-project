export default function FoodCard({ meal, onAddToTray }) {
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
            <span className="absolute left-3 top-3 rounded bg-red-600 px-2 py-1 text-xs font-semibold text-white">
              Spicy
            </span>
          )}
          {!meal.isAvailable && (
            <span className="absolute right-3 top-3 rounded bg-slate-800 px-2 py-1 text-xs font-semibold text-white">
              Sold Out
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

          <p className="mb-2 text-xs font-semibold text-orange-700">
            {meal.category} · {meal.prepTimeMins} min
          </p>
          <p className="text-sm text-slate-600 line-clamp-2 mb-3">
            {meal.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {meal.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 pt-0 flex items-center justify-between mt-2">
        <span className="font-extrabold text-lg text-slate-900">
          ₦{meal.price.toLocaleString("en-NG")}
        </span>

        <button
          type="button"
          disabled={!meal.isAvailable}
          onClick={() => onAddToTray(meal)}
          className={`text-sm font-semibold px-4 py-2 rounded-lg transition ${
            meal.isAvailable
              ? "bg-orange-600 hover:bg-orange-700 text-white cursor-pointer"
              : "bg-slate-300 text-slate-600 cursor-not-allowed"
          }`}
        >
          {meal.isAvailable ? "+ Add to Tray" : "Sold Out"}
        </button>
      </div>
    </div>
  );
}