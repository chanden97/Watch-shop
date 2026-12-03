export default function Footer() {
  return (
    <footer className="mt-12 border-t border-[#d4af37]/15 bg-[#2b1b14] text-[#fff8ed] sm:mt-16">

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-10 sm:px-6 sm:py-12 md:grid-cols-2 xl:grid-cols-4 xl:px-8">

        <div>
          <h2 className="text-xl font-semibold tracking-[0.24em] sm:text-2xl">
            WATCHLY
          </h2>

          <p className="text-[#c4b08e] mt-4">
            Timeless watches for every moment.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-4">
            Shop
          </h3>

          <p className="text-[#c4b08e]">
            Luxury
          </p>

          <p className="text-[#c4b08e]">
            Automatic
          </p>

          <p className="text-[#c4b08e]">
            Sports
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-4">
            Support
          </h3>

          <p className="text-[#c4b08e]">
            Contact Us
          </p>

          <p className="text-[#c4b08e]">
            Shipping
          </p>

          <p className="text-[#c4b08e]">
            Returns
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-4">
            Follow Us
          </h3>

          <p className="text-[#c4b08e]">
            Facebook
          </p>

          <p className="text-[#c4b08e]">
            Instagram
          </p>

          <p className="text-[#c4b08e]">
            TikTok
          </p>
        </div>

      </div>

      <div className="border-t border-[#d4af37]/15 py-5 text-center text-sm text-[#a99a83]">
        © 2026 WATCHLY. All rights reserved.
      </div>

    </footer>
  );
}