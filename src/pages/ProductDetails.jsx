import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import watches from "../data/watch";
import { useShop } from "../context/ShopContext";
import { useToast } from "../context/ToastContext";
import ProductGrid from "../components/ProductGrid";

const tabs = ["Description", "Specifications", "Reviews"];

function ProductTabs({ watch, activeTab, onTabChange }) {
  const specifications = [
    ["Brand", watch.brand],
    ["Model", watch.model || watch.name],
    ["Movement", watch.movement],
    ["Case material", watch.case],
    ["Strap material", watch.strap],
    ["Water resistance", watch.waterResistance],
  ].filter(([, value]) => value);

  return (
    <section className="mt-14 border-t border-[var(--border-accent)]/20 pt-8 md:mt-20">
      <div
        role="tablist"
        aria-label="Product information"
        className="flex gap-6 overflow-x-auto border-b border-[var(--border-accent)]/15"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            id={`product-tab-${tab.toLowerCase()}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            aria-controls="product-tab-panel"
            onClick={() => onTabChange(tab)}
            className={`shrink-0 border-b-2 px-1 pb-4 text-sm font-medium transition-colors ${
              activeTab === tab
                ? "border-[var(--border-accent)] text-[var(--accent-text)]"
                : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div
        id="product-tab-panel"
        role="tabpanel"
        aria-labelledby={`product-tab-${activeTab.toLowerCase()}`}
        className="min-h-36 py-7"
      >
        {activeTab === "Description" && (
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl text-[var(--text-primary)]">
              Designed to stand the test of time
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
              {watch.description}
            </p>
          </div>
        )}

        {activeTab === "Specifications" && (
          specifications.length > 0 ? (
            <dl className="grid max-w-3xl grid-cols-1 gap-x-10 sm:grid-cols-2">
              {specifications.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-5 border-b border-[var(--border-accent)]/10 py-4"
                >
                  <dt className="text-sm text-[var(--text-secondary)]">{label}</dt>
                  <dd className="text-right text-sm font-medium text-[var(--text-primary)]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">
              Specifications are not available for this timepiece.
            </p>
          )
        )}

        {activeTab === "Reviews" && (
          <div className="max-w-3xl rounded-2xl border border-[var(--border-accent)]/15 bg-[var(--card-bg)] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[var(--accent-text)]">
              <Star aria-hidden="true" size={17} fill="currentColor" />
              <span className="font-semibold">{watch.rating} / 5</span>
              <span className="text-sm text-[var(--text-secondary)]">collection rating</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
              Customer-written reviews are not available for this product yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const watch = watches.find((item) => item.id === Number(id));
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { notify } = useToast();
  const [pageState, setPageState] = useState({ id, quantity: 1 });
  const currentState =
    pageState.id === id
      ? pageState
      : {
          id,
          quantity: 1,
          isZoomed: false,
          activeTab: "Description",
          feedback: "",
        };
  const {
    quantity,
    isZoomed = false,
    activeTab = "Description",
    feedback = "",
    selectedImageIndex = 0,
  } = currentState;
  const updatePageState = (updates) => {
    setPageState((current) => ({
      ...(current.id === id
        ? current
        : {
            id,
            quantity: 1,
            isZoomed: false,
            activeTab: "Description",
            feedback: "",
            selectedImageIndex: 0,
          }),
      ...updates,
      id,
    }));
  };

  if (!watch) {
    return (
      <section className="store-section flex min-h-[55vh] items-center justify-center px-5 py-20 text-center">
        <div>
          <p className="eyebrow">WATCHLY collection</p>
          <h1 className="font-display text-3xl text-[var(--text-primary)]">
            Timepiece not found
          </h1>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            This watch may have moved or is no longer available.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--text-on-accent)] transition hover:bg-[var(--accent)]"
          >
            Back to the collection
          </Link>
        </div>
      </section>
    );
  }

  const wishlisted = isInWishlist(watch.id);
  const galleryImages =
    Array.isArray(watch.gallery) && watch.gallery.length > 0
      ? watch.gallery
      : [watch.image];
  const selectedImage = galleryImages[selectedImageIndex] || watch.image;
  const relatedWatches = watches
    .filter((item) => item.id !== watch.id)
    .sort((a, b) => {
      const aRelevance = Number(a.brand === watch.brand) + Number(a.type === watch.type);
      const bRelevance = Number(b.brand === watch.brand) + Number(b.type === watch.type);
      return bRelevance - aRelevance;
    })
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!Number.isInteger(quantity) || quantity < 1) {
      updatePageState({ feedback: "Choose a quantity of at least one." });
      notify({
        type: "error",
        title: "Something went wrong.",
        message: "Unable to add this product. Choose a valid quantity and try again.",
      });
      return;
    }

    const result = addToCart(watch, quantity);
    if (!result.success) {
      notify({
        type: "error",
        title: "Something went wrong.",
        message: "Unable to add this product.",
      });
      return;
    }

    updatePageState({ feedback: "" });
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

  const handleWishlist = () => {
    const result = toggleWishlist(watch);
    updatePageState({ feedback: "" });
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
    <section className="store-section min-h-screen overflow-hidden text-[var(--text-primary)]">
      <div className="section-shell py-8 sm:py-10 lg:py-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-7 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)] sm:text-sm"
        >
          <Link to="/" className="transition-colors hover:text-[var(--accent-text)]">
            Home
          </Link>
          <ChevronRight aria-hidden="true" size={14} />
          <Link to="/shop" className="transition-colors hover:text-[var(--accent-text)]">
            Shop
          </Link>
          <ChevronRight aria-hidden="true" size={14} />
          <span className="text-[var(--text-soft)]" aria-current="page">
            {watch.name}
          </span>
        </nav>

        <section className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] lg:gap-14">
          <div className="min-w-0">
            <div className="group relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border-accent)]/25 bg-[var(--card-bg)] p-6 sm:min-h-[480px] sm:p-10 lg:min-h-[580px]">
              <img
                src={selectedImage}
                alt={`${watch.brand} ${watch.name}`}
                className={`max-h-[440px] w-full object-contain transition-transform duration-500 ease-out sm:max-h-[500px] ${
                  isZoomed ? "scale-125 cursor-zoom-out" : "scale-100 cursor-zoom-in"
                }`}
              />
              <button
                type="button"
                onClick={() => updatePageState({ isZoomed: !isZoomed })}
                aria-label={isZoomed ? "Zoom out of product image" : "Zoom in on product image"}
                aria-pressed={isZoomed}
                className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-accent)]/30 bg-[var(--section-bg)]/90 text-[var(--accent-text)] transition hover:bg-[var(--card-bg)] focus-visible:outline-2 focus-visible:outline-[var(--border-accent)]"
              >
                {isZoomed ? (
                  <ZoomOut aria-hidden="true" size={18} />
                ) : (
                  <ZoomIn aria-hidden="true" size={18} />
                )}
              </button>
            </div>

            {galleryImages.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {galleryImages.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() =>
                      updatePageState({ selectedImageIndex: index, isZoomed: false })
                    }
                    aria-label={`View product image ${index + 1}`}
                    aria-pressed={selectedImageIndex === index}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--card-bg)] p-2 transition sm:h-24 sm:w-24 ${
                      selectedImageIndex === index
                        ? "border border-[var(--border-accent)] ring-1 ring-[var(--border-accent)]/25"
                        : "border border-[var(--border-accent)]/20 hover:border-[var(--border-accent)]/60"
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col lg:py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-text)]">
              {watch.brand}
            </p>
            <h1 className="font-display mt-3 text-4xl leading-tight text-[var(--text-primary)] sm:text-5xl">
              {watch.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-text)]">
                <Star aria-hidden="true" size={16} fill="currentColor" />
                {watch.rating} / 5
              </span>
              <span className="h-1 w-1 rounded-full bg-[var(--text-secondary)]" />
              <span className="text-sm text-[var(--text-secondary)]">WATCHLY collection rating</span>
            </div>

            <p className="mt-6 text-3xl font-semibold tracking-tight text-[var(--accent-text)]">
              ${watch.price.toLocaleString()}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
              {watch.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[var(--border-accent)]/25 bg-[var(--card-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-soft)]">
                {watch.type}
              </span>
              {watch.movement && (
                <span className="rounded-full border border-[var(--border-accent)]/15 px-3.5 py-1.5 text-xs text-[var(--text-secondary)]">
                  {watch.movement} movement
                </span>
              )}
            </div>

            <div className="mt-8 border-t border-[var(--border-accent)]/15 pt-6">
              <p className="text-sm font-medium text-[var(--text-primary)]">Quantity</p>
              <div className="mt-3 inline-flex h-11 items-center rounded-full border border-[var(--border-accent)]/25 bg-[var(--card-bg)]">
                <button
                  type="button"
                  onClick={() =>
                    updatePageState({ quantity: Math.max(1, quantity - 1) })
                  }
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="inline-flex h-10 w-11 items-center justify-center rounded-l-full text-[var(--text-soft)] transition hover:bg-[var(--card-bg)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus aria-hidden="true" size={16} />
                </button>
                <label htmlFor="product-quantity" className="sr-only">
                  Quantity
                </label>
                <input
                  id="product-quantity"
                  type="number"
                  min="1"
                  step="1"
                  value={quantity}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    updatePageState({
                      quantity: Number.isNaN(value) ? 0 : value,
                      feedback: "",
                    });
                  }}
                  className="h-10 w-12 appearance-none bg-transparent text-center text-sm font-semibold text-[var(--text-primary)] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => updatePageState({ quantity: quantity + 1 })}
                  aria-label="Increase quantity"
                  className="inline-flex h-10 w-11 items-center justify-center rounded-r-full text-[var(--text-soft)] transition hover:bg-[var(--card-bg)]"
                >
                  <Plus aria-hidden="true" size={16} />
                </button>
              </div>
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Stock quantity is not listed for this item.
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!Number.isInteger(quantity) || quantity < 1}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--text-on-accent)] transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag aria-hidden="true" size={18} />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={handleWishlist}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${
                  wishlisted
                    ? "border-[var(--border-accent)] bg-[var(--accent)]/10 text-[var(--accent-text)]"
                    : "border-[var(--border-accent)]/45 bg-[var(--section-bg)] text-[var(--text-soft)] hover:bg-[var(--card-bg)]"
                }`}
              >
                <Heart
                  aria-hidden="true"
                  size={18}
                  fill={wishlisted ? "currentColor" : "none"}
                />
                {wishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
              </button>
            </div>

            {feedback && (
              <p
                role="status"
                className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--border-accent)]/20 bg-[var(--card-bg)] px-4 py-3 text-sm leading-5 text-[var(--text-soft)]"
              >
                <Check aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-[var(--accent-text)]" />
                <span>{feedback}</span>
              </p>
            )}

            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--border-accent)]/15 pt-6 sm:grid-cols-2">
              {[
                ["Case", watch.case],
                ["Strap", watch.strap],
                ["Water resistance", watch.waterResistance],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-[var(--card-bg)] px-4 py-3">
                    <p className="text-xs text-[var(--text-secondary)]">{label}</p>
                    <p className="mt-1 text-sm font-medium text-[var(--text-soft)]">{value}</p>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <ProductTabs
          watch={watch}
          activeTab={activeTab}
          onTabChange={(tab) => updatePageState({ activeTab: tab })}
        />

        {relatedWatches.length > 0 && (
          <section className="border-t border-[var(--border-accent)]/15 pt-10 md:pt-14">
            <div className="section-header">
              <p className="eyebrow">Discover more</p>
              <h2 className="font-display section-title">You May Also Like</h2>
            </div>
            <ProductGrid watches={relatedWatches} />
          </section>
        )}
      </div>
    </section>
  );
}
