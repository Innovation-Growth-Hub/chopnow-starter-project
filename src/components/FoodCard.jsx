export default function FoodCard({ meal, onAddToTray }) {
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
<div className="bg-white rounded-xl overflow-hidden flex flex-col justify-between transition hover:shadow-lg">

 {/* Meal Image */}
  <div>
    <div className="h-48 bg-slate-100 relative">
      <img
      src={image}
      alt={name}
      className="w-full h-full object-cover"/>
      {/* Sold Out Badge */}
      {!isAvailable && (
      <span className="absolute top-3 left-3 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">
        Sold Out
      </span>)}

      {/* Spicy Badge */}
      {isSpicy && (
      <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
        Spicy
      </span>)}
    </div>

    {/* Card Content */}
    <div className="p-4">
      <div className="flex justify-between items-start gap-2 mb-2">
        <h3 className="font-bold text-lg text-slate-800">
          {name}
        </h3>

        <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-1 rounded whitespace-nowrap">
          {rating}
        </span>

      </div>
      {/* Category */}
      <p className="text-xs font-semibold text-orange-600 mb-2">
        {category}
      </p>

      {/* Description */}
      <p className="text-sm text-slate-600 line-clamp-2 mb-3">
        {description}
      </p>

      {/* Preparation Time */}
      <p className="text-xs text-slate-500 mb-3">
        {prepTimeMins} minutes preparation
      </p>

      {/* Meal Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {tags?.map((tag, index) => (
        <span
          key={index}
          className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
          {tag}
        </span>))}
      </div>

    </div>
  </div>

  {/* Price & Action Button */}
  <div className="p-4 pt-0 flex items-center justify-between mt-2">

    {/* Price */}
    <span className="font-extrabold text-lg text-slate-900">
      ₦{price.toLocaleString("en-NG")}
    </span>

    {/* Add to Tray Button */}
    <button
      onClick={() => onAddToTray(meal)}
      disabled={!isAvailable}
      className={`text-sm font-semibold px-4 py-2 rounded-lg transition ${
      isAvailable
      ? "bg-orange-600 hover:bg-orange-700 text-white cursor-pointer"
      : "bg-gray-300 text-gray-500 cursor-not-allowed"
      }`}>
      {isAvailable ? "+ Add to Tray" : "Sold Out"}
    </button>
  </div>

</div>
);
}