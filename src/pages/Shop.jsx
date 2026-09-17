import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import watches from "../data/watches";
import ProductGrid from "../components/ProductGrid";

export default function Shop() {
  const [searchParams] = useSearchParams();

  const initialType =
    searchParams.get("type") || "All";

  const [search, setSearch] = useState("");
  const [type, setType] = useState(initialType);
  const [brand, setBrand] = useState("All");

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

  const brands = [
    "All",
    "Rolex",
    "Omega",
    "Seiko",
    "Casio",
    "Tissot",
    "Apple",
  ];

  const filteredWatches = watches.filter((watch) => {

    const matchesSearch =
      watch.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      watch.brand
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesType =
      type === "All" ||
      watch.type === type;

    const matchesBrand =
      brand === "All" ||
      watch.brand === brand;

    return (
      matchesSearch &&
      matchesType &&
      matchesBrand
    );
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      <div className="mb-10">

        <p className="text-gray-500 uppercase tracking-widest">
          Collection
        </p>

        <h1 className="text-5xl font-bold mt-2">
          All Watches
        </h1>

      </div>

      <div className="bg-white rounded-2xl p-6 mb-10 shadow-sm">

        <div className="grid md:grid-cols-3 gap-5">

          <input
            type="text"
            placeholder="Search watches..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          />

          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value)
            }
            className="border rounded-xl px-4 py-3"
          >
            {types.map((item) => (
              <option key={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={brand}
            onChange={(e) =>
              setBrand(e.target.value)
            }
            className="border rounded-xl px-4 py-3"
          >
            {brands.map((item) => (
              <option key={item}>
                {item}
              </option>
            ))}
          </select>

        </div>

      </div>

      <p className="text-gray-500 mb-6">
        {filteredWatches.length} watches found
      </p>

      <ProductGrid watches={filteredWatches} />

    </section>
  );
}