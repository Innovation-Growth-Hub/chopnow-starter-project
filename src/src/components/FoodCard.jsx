export default function FoodCard({ meal, onAddToTray = () => {} }) {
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
    tags,
  } = meal;

  return (
    <div className="bg-white rounded-xl overflow-hidden flex flex-col justify-between transition hover:shadow-xs">
      <div>
        <div className="h-48 bg-slate-100 relative">
          <img src={image} alt={name} className="w-full h-full object-cover" />
          {isSpicy && (
            <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
              Spicy
            </span>
          )}
          {!isAvailable && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-gray-900 text-white text-sm font-bold px-3 py-1 rounded">
                Sold Out
              </span>
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex justify-between items-start gap-2 mb-1">
            <div>
              <p className="text-xs text-orange-600 font-semibold uppercase tracking-wide mb-1">
                {category}
              </p>
              <h3 className="font-bold text-lg text-slate-800">{name}</h3>
            </div>
            <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-1 rounded whitespace-nowrap">
              ★ {rating}
            </span>
          </div>

          <p className="text-sm text-slate-600 line-clamp-2 mb-2">{description}</p>
          <p className="text-xs text-slate-500 mb-3">Prep time: {prepTimeMins} mins</p>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 pt-0 flex items-center justify-between mt-2">
        <div>
          <span className="font-extrabold text-lg text-slate-900">
            ₦{price.toLocaleString()}
          </span>
        </div>

        <button
          onClick={() => onAddToTray(meal)}
          disabled={!isAvailable}
          className={`text-sm font-semibold px-4 py-2 rounded-lg transition ${
            isAvailable
              ? "bg-orange-600 hover:bg-orange-700 text-white cursor-pointer"
              : "bg-gray-300 text-gray-600 cursor-not-allowed"
          }`}
        >
          {isAvailable ? "+ Add to Tray" : "Sold Out"}
        </button>
      </div>
    </div>
  );
}
