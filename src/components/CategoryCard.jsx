import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?type=${encodeURIComponent(category.name)}`}
      className="category-card group"
    >
      <img
        src={category.image}
        alt={category.name}
      />

      <div className="label">
        <h3>{category.name}</h3>
      </div>
    </Link>
  );
}