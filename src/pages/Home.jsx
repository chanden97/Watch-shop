import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import CategoryCard from "../components/CategoryCard";

import watches from "../data/watches";
import categories from "../data/categories";

export default function Home() {
  const featured = watches.slice(0, 4);

  return (
    <>
      <Hero />

      {/* TYPES */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-10">

          <p className="text-gray-500 uppercase tracking-widest">
            Explore
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Watch Types
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">

          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}

        </div>

      </section>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="mb-10">

          <p className="text-gray-500 uppercase tracking-widest">
            Our Selection
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Featured Watches
          </h2>

        </div>

        <ProductGrid watches={featured} />

      </section>
    </>
  );
}