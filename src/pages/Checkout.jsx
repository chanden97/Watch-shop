import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function Checkout() {
  const { cartTotal } = useShop();

  const handleOrder = (e) => {
    e.preventDefault();

    alert("Order placed successfully! 🎉");
  };

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold mb-10">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        <form
          onSubmit={handleOrder}
          className="bg-white p-7 rounded-2xl"
        >

          <h2 className="text-2xl font-bold mb-6">
            Customer Information
          </h2>

          <div className="space-y-4">

            <input
              placeholder="Full Name"
              className="w-full border rounded-xl px-4 py-3"
              required
            />

            <input
              placeholder="Email"
              type="email"
              className="w-full border rounded-xl px-4 py-3"
              required
            />

            <input
              placeholder="Phone"
              className="w-full border rounded-xl px-4 py-3"
              required
            />

            <input
              placeholder="Address"
              className="w-full border rounded-xl px-4 py-3"
              required
            />

          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-full mt-8 font-semibold"
          >
            Place Order
          </button>

        </form>

        <div className="bg-black text-white p-7 rounded-2xl">

          <h2 className="text-2xl font-bold">
            Order Summary
          </h2>

          <div className="flex justify-between mt-8">

            <span>
              Total
            </span>

            <strong>
              ${cartTotal.toLocaleString()}
            </strong>

          </div>

        </div>

      </div>

      <Link
        to="/shop"
        className="inline-block mt-8 underline"
      >
        ← Continue Shopping
      </Link>

    </section>
  );
}