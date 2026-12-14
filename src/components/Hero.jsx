import { Link } from "react-router-dom";
import heroImage from "../assets/watch/casio/contactpic/watch.jpg";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[480px] items-center overflow-hidden border-b border-[#C9A45C]/20 px-4 py-16 sm:px-6 md:min-h-[560px]">
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_45%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#24160f]/95 via-[#24160f]/75 to-[#24160f]/20"
      />

      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#E5BD75]">
            WATCHLY — Time, refined
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
            Precision{" "}
            <span className="text-[#C9A45C]">in every second.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#E1E1E1] sm:text-lg">
            Discover refined timepieces crafted for modern living, elevated
            occasions, and everyday confidence.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#C9A45C] px-6 py-2.5 text-sm font-semibold text-[#24160f] transition-colors hover:bg-[#E5BD75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5BD75]"
            >
              Shop Collection
            </Link>
            <Link
              to="/shop?type=Luxury"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#C9A45C] px-6 py-2.5 text-sm font-semibold text-[#E5BD75] transition-colors hover:bg-[#C9A45C] hover:text-[#24160f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5BD75]"
            >
              Best Sellers
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
            <div>
              <p className="text-2xl font-semibold text-[#E5BD75]">2.4k+</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/75">
                Owners
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#E5BD75]">120+</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/75">
                Styles
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#E5BD75]">4.9/5</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/75">
                Rated
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
