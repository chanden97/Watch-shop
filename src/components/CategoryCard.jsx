import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?type=${category.name}`}
      className="relative h-48 rounded-2xl overflow-hidden group"
    >

      <img
        src={category.image}
        alt={category.name}
        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
      />

      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">

        <h3 className="text-white text-xl font-bold">
          {category.name}
        </h3>

      </div>

    </Link>
  );
}