import WatchCard from "./WatchCard";

export default function ProductGrid({ watches }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {watches.map((watch) => (
        <WatchCard
          key={watch.id}
          watch={watch}
        />
      ))}
    </div>
  );
}