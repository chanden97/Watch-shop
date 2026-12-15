import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";

import watches from "../data/watch";
import categories from "../data/categories";
import brands from "../data/brands";
import ProductGrid from "../components/ProductGrid";
import BrandFilterBar from "../components/BrandFilterBar";
import TypeFilterBar from "../components/TypeFilterBar";

const PRICE_LABELS = {
  "under-500": "Under $500",
  "500-2000": "$500 – $1,999",
  "over-2000": "$2,000 and above",
};

const VALID_TYPES = new Set(categories.map((category) => category.name));
const VALID_BRANDS = new Set(brands.map((brand) => brand.name));
const VALID_PRICES = new Set(["all", "under-500", "500-2000", "over-2000"]);
const VALID_SORTS = new Set([
  "featured",
  "price-low",
  "price-high",
  "rating",
  "brand",
  "category",
]);

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("q") || "";
  const rawType = searchParams.get("type") || "All";
  const type = VALID_TYPES.has(rawType) ? rawType : "All";
  const rawBrand = searchParams.get("brand") || "All";
  const brand = VALID_BRANDS.has(rawBrand) ? rawBrand : "All";
  const rawPrice = searchParams.get("price") || "all";
  const priceRange = VALID_PRICES.has(rawPrice) ? rawPrice : "all";
  const rawSort = searchParams.get("sort") || "featured";
  const sortBy = VALID_SORTS.has(rawSort) ? rawSort : "featured";

  const updateParam = (key, value, defaultValue) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!value || value === defaultValue) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        return next;
      },
      { replace: true }
    );
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const countsByType = useMemo(() => {
    return watches.reduce((acc, watch) => {
      acc[watch.type] = (acc[watch.type] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const countsByBrand = useMemo(() => {
    return watches.reduce((acc, watch) => {
      acc[watch.brand] = (acc[watch.brand] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const sortedWatches = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    const filtered = watches.filter((watch) => {
      const matchesSearch =
        !searchTerm ||
        watch.name.toLowerCase().includes(searchTerm) ||
        watch.brand.toLowerCase().includes(searchTerm) ||
        watch.type.toLowerCase().includes(searchTerm) ||
        watch.movement.toLowerCase().includes(searchTerm) ||
        watch.case.toLowerCase().includes(searchTerm) ||
        watch.strap.toLowerCase().includes(searchTerm) ||
        watch.description.toLowerCase().includes(searchTerm);

      const matchesType = type === "All" || watch.type === type;
      const matchesBrand = brand === "All" || watch.brand === brand;
      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under-500" && watch.price < 500) ||
        (priceRange === "500-2000" &&
          watch.price >= 500 &&
          watch.price < 2000) ||
        (priceRange === "over-2000" && watch.price >= 2000);

      return matchesSearch && matchesType && matchesBrand && matchesPrice;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating || b.price - a.price;
        case "brand":
          return a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name);
        case "category":
          return a.type.localeCompare(b.type) || a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }, [search, type, brand, priceRange, sortBy]);

  const activeFilters = [];
  if (search.trim()) {
    activeFilters.push({
      key: "q",
      label: `Search: "${search.trim()}"`,
      onRemove: () => updateParam("q", "", ""),
    });
  }
  if (type !== "All") {
    activeFilters.push({
      key: "type",
      label: `Type: ${type}`,
      onRemove: () => updateParam("type", "All", "All"),
    });
  }
  if (brand !== "All") {
    activeFilters.push({
      key: "brand",
      label: `Brand: ${brand}`,
      onRemove: () => updateParam("brand", "All", "All"),
    });
  }
  if (priceRange !== "all") {
    activeFilters.push({
      key: "price",
      label: `Price: ${PRICE_LABELS[priceRange]}`,
      onRemove: () => updateParam("price", "all", "all"),
    });
  }

  const hasActiveFilters = activeFilters.length > 0 || sortBy !== "featured";

  const heading =
    brand !== "All" && type !== "All"
      ? `${brand} ${type} Watches`
      : brand !== "All"
      ? `${brand} Watches`
      : type !== "All"
      ? `${type} Watches`
      : "All Watches";

  return (
    <section className="store-section min-h-[65vh]">
      <div className="section-shell py-12 md:py-16">
        <div className="mb-8 md:mb-10">
          <p className="eyebrow">The WATCHLY collection</p>
          <h1 className="font-display text-4xl leading-tight text-[var(--text-primary)] sm:text-5xl">
            {heading}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--text-secondary)]">
            Explore curated timepieces by brand, category, and price—crafted for
            enduring style and everyday precision.
          </p>
        </div>

        <BrandFilterBar
          brands={brands}
          selectedBrand={brand}
          onSelectBrand={(value) => updateParam("brand", value, "All")}
          countsByBrand={countsByBrand}
        />

        <TypeFilterBar
          categories={categories}
          selectedType={type}
          onSelectType={(value) => updateParam("type", value, "All")}
          countsByType={countsByType}
          totalCount={watches.length}
        />

        <div className="mb-6 rounded-2xl border border-[var(--border-accent)]/20 bg-[var(--card-bg)] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-soft)]">
              <SlidersHorizontal aria-hidden="true" size={14} className="text-[var(--accent-text)]" />
              Search &amp; Filter
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)] transition hover:text-[var(--text-primary)]"
              >
                <RotateCcw aria-hidden="true" size={13} />
                Reset all
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
            <div className="relative">
              <Search
                aria-hidden="true"
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              />
              <input
                type="search"
                placeholder="Search model, brand, type..."
                value={search}
                onChange={(event) => updateParam("q", event.target.value, "")}
                aria-label="Search watches by name, brand, type, or movement"
                className="shop-control !pl-10 !pr-9"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => updateParam("q", "", "")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[var(--text-secondary)] transition hover:bg-[var(--card-bg)] hover:text-[var(--text-primary)]"
                >
                  <X aria-hidden="true" size={14} />
                </button>
              )}
            </div>

            <select
              value={type}
              onChange={(event) =>
                updateParam("type", event.target.value, "All")
              }
              aria-label="Filter by watch category"
              className="shop-control"
            >
              <option value="All">All categories</option>
              {categories.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            <select
              value={brand}
              onChange={(event) =>
                updateParam("brand", event.target.value, "All")
              }
              aria-label="Filter by brand"
              className="shop-control"
            >
              <option value="All">All brands</option>
              {brands.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            <select
              value={priceRange}
              onChange={(event) =>
                updateParam("price", event.target.value, "all")
              }
              aria-label="Filter by price"
              className="shop-control"
            >
              <option value="all">Any price</option>
              <option value="under-500">Under $500</option>
              <option value="500-2000">$500 – $1,999</option>
              <option value="over-2000">$2,000 and above</option>
            </select>

            <select
              value={sortBy}
              onChange={(event) =>
                updateParam("sort", event.target.value, "featured")
              }
              aria-label="Sort watches"
              className="shop-control"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="brand">Sort by Brand</option>
              <option value="category">Sort by Category</option>
            </select>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[var(--text-secondary)]" aria-live="polite">
            Showing{" "}
            <span className="font-semibold text-[var(--accent-text)]">
              {sortedWatches.length}
            </span>{" "}
            of {watches.length}{" "}
            {sortedWatches.length === 1 ? "timepiece" : "timepieces"}
          </p>

          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeFilters.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  onClick={filter.onRemove}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)]/35 bg-[var(--card-bg)] px-3 py-1 text-xs font-medium text-[var(--text-soft)] transition hover:border-[var(--border-accent)] hover:bg-[var(--card-bg)]"
                >
                  <span>{filter.label}</span>
                  <X aria-hidden="true" size={13} className="text-[var(--accent-text)]" />
                </button>
              ))}
            </div>
          )}
        </div>

        {sortedWatches.length > 0 ? (
          <ProductGrid watches={sortedWatches} />
        ) : (
          <div className="rounded-2xl border border-dashed border-[var(--border-accent)]/30 bg-[var(--card-bg)] px-5 py-16 text-center">
            <h2 className="font-display text-2xl text-[var(--text-primary)]">
              No watches found
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Try a different search term or adjust your brand, type, and price
              filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--text-on-accent)] transition hover:bg-[var(--accent)]"
            >
              <RotateCcw aria-hidden="true" size={15} />
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
