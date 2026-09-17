import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function Navbar() {
  const { cartCount, wishlist } = useShop();

  return (
    <nav className="sticky top-0 z-50 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <Link
          to="/"
          className="text-2xl font-bold tracking-[0.3em]"
        >
          WATCHLY
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-gray-300">
            Home
          </Link>

          <Link to="/shop" className="hover:text-gray-300">
            Shop
          </Link>

          <Link to="/wishlist" className="hover:text-gray-300">
            ❤️ {wishlist.length}
          </Link>

          <Link to="/cart" className="hover:text-gray-300">
            🛒 {cartCount}
          </Link>
        </div>

        <Link
          to="/login"
          className="border border-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition"
        >
          Login
        </Link>

      </div>
    </nav>
  );
}