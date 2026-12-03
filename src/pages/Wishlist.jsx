import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useShop } from "../context/ShopContext";
import ProductGrid from "../components/ProductGrid";

export default function Wishlist() {
  const { wishlist } = useShop();

  return (
    <section className="store-section min-h-[60vh] text-[#fff8ed]">
      <div className="section-shell py-12 sm:py-16">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Saved pieces</p>
            <h1 className="font-display text-4xl leading-tight sm:text-5xl">
              My Favourites
            </h1>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#38251b] px-4 py-2 text-sm text-[#e8d5a3]">
            <Heart aria-hidden="true" size={16} className="text-[#e8c76a]" />
            <span>
              {wishlist.length} item{wishlist.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>

        {wishlist.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#d4af37]/30 bg-[#2b1b14] px-5 py-14 text-center sm:px-8 sm:py-16">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37]/25 bg-[#38251b] text-[#e8c76a]">
              <Heart aria-hidden="true" size={25} />
            </div>
            <h2 className="font-display text-2xl text-[#fff8ed]">
              Your favourites list is empty
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#c4b08e]">
              Save the watches you love and come back to them anytime.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#d4af37] px-6 py-3 text-sm font-semibold text-[#24160f] transition hover:bg-[#e8c76a]"
            >
              Explore watches
            </Link>
          </div>
        ) : (
          <ProductGrid watches={wishlist} />
        )}
      </div>
    </section>
  );
}
