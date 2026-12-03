import WatchCard from "./WatchCard";

export default function ProductGrid({ watches }) {
  return (
    <div className="product-grid grid gap-4 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 xl:gap-7">
      {watches.map((watch) => (
        <WatchCard
          key={watch.id}
          watch={watch}
        />
      ))}
    </div>
  );
}