import { X } from "lucide-react";

export default function BrandFilterBar({
  brands,
  selectedBrand,
  onSelectBrand,
  countsByBrand,
}) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
            Featured Maisons
          </p>
          <h2 className="font-display mt-1 text-2xl text-[#fff8ed]">
            Shop by Brand
          </h2>
        </div>

        {selectedBrand !== "All" && (
          <button
            type="button"
            onClick={() => onSelectBrand("All")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/30 bg-[#2b1b14] px-3 py-1.5 text-xs font-medium text-[#e8c76a] transition hover:border-[#d4af37] hover:bg-[#38251b]"
          >
            <X aria-hidden="true" size={14} />
            All brands
          </button>
        )}
      </div>

      <div
        role="group"
        aria-label="Filter watches by brand"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      >
        {brands.map((item) => {
          const isActive = selectedBrand === item.name;
          const count = countsByBrand[item.name] || 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectBrand(isActive ? "All" : item.name)}
              aria-pressed={isActive}
              className={`group flex items-center gap-3 rounded-2xl border p-3 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
                isActive
                  ? "border-[#d4af37] bg-[#463124] shadow-[0_12px_30px_rgba(212,175,55,0.14)] ring-1 ring-[#d4af37]/30"
                  : "border-[#d4af37]/20 bg-[#38251b] hover:-translate-y-0.5 hover:border-[#d4af37]/50 hover:bg-[#412b20]"
              }`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#24160f] p-1.5">
                <img
                  src={item.image}
                  alt=""
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0">
                <p
                  className={`truncate text-sm font-semibold ${
                    isActive ? "text-[#e8c76a]" : "text-[#fff8ed]"
                  }`}
                >
                  {item.name}
                </p>
                <p className="truncate text-[11px] text-[#a99a83]">
                  {item.origin}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#c4b08e]">
                  {count} {count === 1 ? "watch" : "watches"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
