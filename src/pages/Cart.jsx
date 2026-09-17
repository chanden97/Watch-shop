import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function Cart() {
  const {
    cart,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useShop();

  if (cart.length === 0) {
    return (
      <section className="text-center py-32">

        <h1 className="text-4xl font-bold">
          Your Cart Is Empty
        </h1>

        <Link
          to="/shop"
          className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full"
        >
          Continue Shopping
        </Link>

      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold mb-10">
        Shopping Cart
      </h1>

      <div className="space-y-5">

        {cart.map((item) => (

          <div
            key={item.id}
            className="bg-white p-5 rounded-2xl flex flex-col md:flex-row items-center gap-5"
          >

            <img
              src={item.image}
              alt={item.name}
              className="w-32 h-32 object-cover rounded-xl"
            />

            <div className="flex-1">

              <p className="text-gray-500">
                {item.brand}
              </p>

              <h2 className="text-xl font-bold">
                {item.name}
              </h2>

              <p className="font-semibold mt-2">
                ${item.price.toLocaleString()}
              </p>

            </div>

            <div className="flex items-center gap-4">

              <button
                onClick={() =>
                  decreaseQuantity(item.id)
                }
                className="w-8 h-8 border rounded-full"
              >
                -
              </button>

              <span>
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  increaseQuantity(item.id)
                }
                className="w-8 h-8 border rounded-full"
              >
                +
              </button>

            </div>

            <button
              onClick={() =>
                removeFromCart(item.id)
              }
              className="text-red-500"
            >
              Remove
            </button>

          </div>

        ))}

      </div>

      <div className="mt-10 bg-black text-white p-8 rounded-2xl">

        <div className="flex justify-between text-xl">

          <span>Total</span>

          <strong>
            ${cartTotal.toLocaleString()}
          </strong>

        </div>

        <Link
          to="/checkout"
          className="block text-center bg-white text-black py-4 rounded-full mt-6 font-semibold"
        >
          Proceed to Checkout
        </Link>

      </div>

    </section>
  );
}