import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function WatchCard({ watch }) {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition">

      <div className="relative bg-gray-100">

        <img
          src={watch.image}
          alt={watch.name}
          className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
        />

        <button
          onClick={() => toggleWishlist(watch)}
          className="absolute top-4 right-4 bg-white rounded-full w-10 h-10"
        >
          {isInWishlist(watch.id) ? "❤️" : "♡"}
        </button>

        <span className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-xs">
          {watch.type}
        </span>

      </div>

      <div className="p-5">

        <p className="text-gray-500 text-sm">
          {watch.brand}
        </p>

        <Link to={`/product/${watch.id}`}>
          <h3 className="text-xl font-semibold mt-1 hover:underline">
            {watch.name}
          </h3>
        </Link>

        <div className="flex justify-between items-center mt-4">

          <span className="font-bold text-lg">
            ${watch.price.toLocaleString()}
          </span>

          <span className="text-sm">
            ⭐ {watch.rating}
          </span>

        </div>

        <button
          onClick={() => addToCart(watch)}
          className="w-full bg-black text-white py-3 rounded-full mt-5 hover:bg-gray-800 transition"
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}
