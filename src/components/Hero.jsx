import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-black text-white min-h-[600px] flex items-center">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>

          <p className="uppercase tracking-[0.4em] text-gray-400 mb-5">
            Premium Collection
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Timeless
            <br />
            Elegance
          </h1>

          <p className="text-gray-400 text-lg mt-6 max-w-lg">
            Discover watches designed to define your
            style, personality and every important moment.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-8 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            SHOP COLLECTION
          </Link>

        </div>

        <div className="flex justify-center">

          <img
            src="/images/rolex.jpg"
            alt="Luxury Watch"
            className="w-full max-w-lg h-[450px] object-cover rounded-2xl"
          />

        </div>

      </div>

    </section>
  );
}