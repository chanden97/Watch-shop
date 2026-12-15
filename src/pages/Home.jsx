import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import CategoryCard from "../components/CategoryCard";
import { Gem, ShieldCheck, Truck } from "lucide-react";

import watches from "../data/watch";
import categories from "../data/categories";

export default function Home() {
  const featured = watches.slice(0, 4);
  const highlights = [
    {
      title: "Complimentary shipping",
      text: "Enjoy complimentary delivery on orders over $200.",
      icon: Truck,
    },
    {
      title: "Two-year warranty",
      text: "Every timepiece includes dedicated care and service coverage.",
      icon: ShieldCheck,
    },
    {
      title: "A considered collection",
      text: "Discover enduring design and exceptional craftsmanship.",
      icon: Gem,
    },
  ];

  return (
    <>
      <Hero />

      <section className="store-section-alt border-y border-[var(--border-accent)]/10 py-12 md:py-14">
        <div className="section-shell">
          <div className="feature-strip !mt-0">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="feature-item">
                  <span className="feature-icon">
                    <Icon aria-hidden="true" size={22} strokeWidth={1.6} />
                  </span>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="store-section section-shell py-14 md:py-20">
        <div className="section-header text-center">
          <p className="eyebrow">Explore</p>
          <h2 className="font-display section-title">Watch Categories</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section className="store-section-alt border-y border-[var(--border-accent)]/10 py-14 md:py-20">
        <div className="section-shell">
          <div className="section-header">
            <p className="eyebrow">Our selection</p>
            <h2 className="font-display section-title">Featured Watches</h2>
          </div>

          <ProductGrid watches={featured} />
        </div>
      </section>
    </>
  );
}