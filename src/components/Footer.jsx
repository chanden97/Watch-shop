export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-2xl font-bold tracking-widest">
            WATCHLY
          </h2>

          <p className="text-gray-400 mt-4">
            Timeless watches for every moment.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-4">
            Shop
          </h3>

          <p className="text-gray-400">
            Luxury
          </p>

          <p className="text-gray-400">
            Automatic
          </p>

          <p className="text-gray-400">
            Sports
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-4">
            Support
          </h3>

          <p className="text-gray-400">
            Contact Us
          </p>

          <p className="text-gray-400">
            Shipping
          </p>

          <p className="text-gray-400">
            Returns
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-4">
            Follow Us
          </h3>

          <p className="text-gray-400">
            Facebook
          </p>

          <p className="text-gray-400">
            Instagram
          </p>

          <p className="text-gray-400">
            TikTok
          </p>
        </div>

      </div>

      <div className="border-t border-gray-800 text-center py-5 text-gray-500">
        © 2026 WATCHLY. All rights reserved.
      </div>

    </footer>
  );
}