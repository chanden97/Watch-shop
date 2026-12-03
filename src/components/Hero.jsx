import { Link } from "react-router-dom";
import rolexImage from "../assets/watch/rolex/rolex1.png";

export default function Hero() {
  return (
    <section className="hero-section relative overflow-hidden text-[#fff8ed]">
      <div className="pointer-events-none absolute -left-36 top-0 h-96 w-96 rounded-full bg-[#d4af37]/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-12">

          <div>
            <p className="mb-5 inline-flex items-center rounded-full border border-[#d4af37]/25 bg-[#38251b]/70 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#e8d5a3]">
              Premium Collection
            </p>

            <h1 className="font-display text-[clamp(2.6rem,7vw,4.75rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
              Precision
              <span className="mt-2 block text-[#e8c76a]">in every second.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-[#c4b08e] sm:text-lg">
              Discover refined timepieces crafted for modern living, elevated occasions, and everyday confidence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#d4af37] px-7 py-3.5 text-sm font-semibold text-[#24160f] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e8c76a]"
              >
                Shop Collection
              </Link>

              <Link
                to="/shop?type=Luxury"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#2b1b14]/30 px-7 py-3.5 text-sm font-semibold text-[#f1dfaf] transition duration-200 hover:border-[#e8c76a] hover:bg-[#d4af37]/10"
              >
                Best Sellers
              </Link>
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-5 text-left">
              <div>
                <p className="text-2xl font-semibold text-[#e8c76a]">2.4k+</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#c4b08e]">Owners</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#e8c76a]">120+</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#c4b08e]">Styles</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#e8c76a]">4.9/5</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#c4b08e]">Rated</p>
              </div>
            </div>
          </div>

          <div className="relative flex min-w-0 justify-center">
            <div className="hero-visual">
              <div className="hero-image-wrap">
                <img
                  src={rolexImage}
                  alt="Luxury Watch"
                  className="hero-image"
                />
              </div>

              <div className="floating-badge">
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">From</span>
                <strong className="mt-1 block text-2xl font-bold text-white">$499</strong>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}