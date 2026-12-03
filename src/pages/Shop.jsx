import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import watches from "../data/watch";
import ProductGrid from "../components/ProductGrid";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [type, setType] = useState(searchParams.get("type") || "All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const types = [
    "All",
    "Luxury",
    "Automatic",
    "Mechanical",
    "Quartz",
    "Digital",
    "Smart Watch",
    "Sports",
    "Diving",
    "Dress",
    "Chronograph",
  ];

  const brands = ["All", "Rolex", "Omega", "Seiko", "Casio", "Tissot", "Apple"];

  const filteredWatches = watches.filter((watch) => {
    const searchTerm = search.trim().toLowerCase();
    const matchesSearch =
      watch.name.toLowerCase().includes(searchTerm) ||
      watch.brand.toLowerCase().includes(searchTerm);
    const matchesType = type === "All" || watch.type === type;
    const matchesBrand = brand === "All" || watch.brand === brand;
    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "under-500" && watch.price < 500) ||
      (priceRange === "500-2000" && watch.price >= 500 && watch.price < 2000) ||
      (priceRange === "over-2000" && watch.price >= 2000);

    return matchesSearch && matchesType && matchesBrand && matchesPrice;
  });

  const sortedWatches = [...filteredWatches].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "brand":
        return a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name);
      case "category":
        return a.type.localeCompare(b.type) || a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <section className="store-section min-h-[65vh]">
      <div className="section-shell py-12 md:py-16">
        <div className="mb-8 md:mb-10">
          <p className="eyebrow">The WATCHLY collection</p>
          <h1 className="font-display text-4xl leading-tight text-[#fff8ed] sm:text-5xl">
            All Watches
          </h1>
          <p className="mt-3 text-base leading-7 text-[#c4b08e]">
            Discover timepieces selected for enduring style and precision.
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-[#d4af37]/20 bg-[#38251b] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
            <input
              type="search"
              placeholder="Search watches..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search watches by name or brand"
              className="shop-control"
            />

            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              aria-label="Filter by watch category"
              className="shop-control"
            >
              {types.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All categories" : item}
                </option>
              ))}
            </select>

            <select
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              aria-label="Filter by brand"
              className="shop-control"
            >
              {brands.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All brands" : item}
                </option>
              ))}
            </select>

            <select
              value={priceRange}
              onChange={(event) => setPriceRange(event.target.value)}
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
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort watches"
              className="shop-control"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="brand">Sort by Brand</option>
              <option value="category">Sort by Category</option>
            </select>
          </div>
        </div>

        <p className="mb-5 text-sm text-[#c4b08e]" aria-live="polite">
          <span className="font-semibold text-[#e8c76a]">{sortedWatches.length}</span>{" "}
          {sortedWatches.length === 1 ? "timepiece" : "timepieces"} found
        </p>

        {sortedWatches.length > 0 ? (
          <ProductGrid watches={sortedWatches} />
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d4af37]/30 bg-[#2b1b14] px-5 py-16 text-center">
            <h2 className="font-display text-2xl text-[#fff8ed]">
              No watches found
            </h2>
            <p className="mt-2 text-sm text-[#c4b08e]">
              Try a different search or adjust your filters.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
