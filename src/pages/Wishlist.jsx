import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function Wishlist() {
  const {
    wishlist,
    toggleWishlist,
  } = useShop();

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold mb-10">
        My Wishlist ❤️
      </h1>

      {wishlist.length === 0 ? (

        <div className="text-center py-20">
          <p className="text-gray-500">
            Your wishlist is empty.
          </p>
        </div>

      ) : (

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {wishlist.map((watch) => (

            <div
              key={watch.id}
              className="bg-white rounded-2xl overflow-hidden shadow"
            >

              <img
                src={watch.image}
                alt={watch.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">

                <p className="text-gray-500">
                  {watch.brand}
                </p>

                <h2 className="text-xl font-bold">
                  {watch.name}
                </h2>

                <p className="font-bold mt-2">
                  ${watch.price.toLocaleString()}
                </p>

                <Link
                  to={`/product/${watch.id}`}
                  className="block text-center bg-black text-white py-3 rounded-full mt-4"
                >
                  View Product
                </Link>

                <button
                  onClick={() =>
                    toggleWishlist(watch)
                  }
                  className="w-full text-red-500 mt-3"
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  );
}