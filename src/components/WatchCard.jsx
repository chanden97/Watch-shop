import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { useToast } from "../context/ToastContext";

export default function WatchCard({ watch }) {
  const { notify } = useToast();
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  const handleAddToCart = () => {
    const result = addToCart(watch);

    if (!result.success) {
      notify({
        type: "error",
        title: "Something went wrong.",
        message: "Unable to add this product.",
      });
      return;
    }

    notify({
      type: result.updated ? "info" : "success",
      title: result.updated ? "Cart Updated!" : "Added to Cart!",
      message: result.updated
        ? "Item already in your cart. Quantity updated."
        : "This watch has been added to your shopping cart successfully.",
      product: watch,
      actionLabel: "View Cart",
      actionTo: "/cart",
    });
  };

  const handleWishlistToggle = () => {
    const result = toggleWishlist(watch);
    notify({
      type: "success",
      title: result.added ? "Added to Wishlist!" : "Removed from Wishlist",
      message: result.added
        ? "This watch has been added to your wishlist."
        : "This watch has been removed from your wishlist.",
      product: watch,
      actionLabel: "View Wishlist",
      actionTo: "/wishlist",
    });
  };

  return (
    <div className="watch-card group">
      <div className="relative overflow-hidden bg-[#463124]">
        <img
          src={watch.image}
          alt={watch.name}
          className="h-64 w-full object-contain p-5 transition duration-500 group-hover:scale-[1.04] sm:h-72"
        />

        <button
          onClick={handleWishlistToggle}
          className="wishlist-btn"
          aria-label={isInWishlist(watch.id) ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isInWishlist(watch.id) ? "♥" : "♡"}
        </button>

        <span className="type-tag">
          {watch.type}
        </span>
      </div>

      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#c4b08e]">
          {watch.brand}
        </p>

        <Link to={`/product/${watch.id}`}>
          <h3 className="mt-2 text-lg font-medium text-[#fff8ed] transition group-hover:text-[#e8c76a]">
            {watch.name}
          </h3>
        </Link>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-[#e8c76a]">
            ${watch.price.toLocaleString()}
          </span>

          <span className="rounded-full border border-[#d4af37]/20 bg-[#24160f] px-2.5 py-1 text-sm font-medium text-[#f1dfaf]">
            <span className="text-[#d4af37]">★</span> {watch.rating}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          className="mt-5 w-full rounded-full bg-[#d4af37] px-4 py-3 text-sm font-semibold text-[#24160f] transition duration-200 hover:bg-[#e8c76a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1dfaf]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
