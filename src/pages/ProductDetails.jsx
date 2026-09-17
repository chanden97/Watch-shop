    import { useParams, Link } from "react-router-dom";

import watches from "../data/watches";
import { useShop } from "../context/ShopContext";

export default function ProductDetails() {
  const { id } = useParams();

  const watch = watches.find(
    (item) => item.id === Number(id)
  );

  const { addToCart } = useShop();

  if (!watch) {
    return (
      <div className="text-center py-32">

        <h1 className="text-3xl font-bold">
          Watch not found
        </h1>

        <Link
          to="/shop"
          className="inline-block mt-5 bg-black text-white px-6 py-3 rounded-full"
        >
          Back to Shop
        </Link>

      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="grid md:grid-cols-2 gap-12">

        <div className="bg-gray-100 rounded-2xl overflow-hidden">

          <img
            src={watch.image}
            alt={watch.name}
            className="w-full h-[550px] object-cover"
          />

        </div>

        <div className="flex flex-col justify-center">

          <p className="text-gray-500">
            {watch.brand}
          </p>

          <h1 className="text-5xl font-bold mt-2">
            {watch.name}
          </h1>

          <div className="mt-5">
            ⭐ {watch.rating}
          </div>

          <p className="text-3xl font-bold mt-6">
            ${watch.price.toLocaleString()}
          </p>

          <p className="text-gray-600 leading-7 mt-6">
            {watch.description}
          </p>

          <div className="border-t mt-8 pt-8 space-y-4">

            <p>
              <strong>Type:</strong>{" "}
              {watch.type}
            </p>

            <p>
              <strong>Movement:</strong>{" "}
              {watch.movement}
            </p>

            <p>
              <strong>Case:</strong>{" "}
              {watch.case}
            </p>

            <p>
              <strong>Strap:</strong>{" "}
              {watch.strap}
            </p>

            <p>
              <strong>Water Resistance:</strong>{" "}
              {watch.waterResistance}
            </p>

          </div>

          <button
            onClick={() => addToCart(watch)}
            className="bg-black text-white py-4 rounded-full mt-8 hover:bg-gray-800"
          >
            Add to Cart
          </button>

        </div>

      </div>

    </section>
  );
}