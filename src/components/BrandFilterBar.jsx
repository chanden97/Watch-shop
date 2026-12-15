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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-text)]">
            Featured Maisons
          </p>
          <h2 className="font-display mt-1 text-2xl text-[var(--text-primary)]">
            Shop by Brand
          </h2>
        </div>

        {selectedBrand !== "All" && (
          <button
            type="button"
            onClick={() => onSelectBrand("All")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)]/30 bg-[var(--card-bg)] px-3 py-1.5 text-xs font-medium text-[var(--accent-text)] transition hover:border-[var(--border-accent)] hover:bg-[var(--card-bg)]"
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
              className={`group flex items-center gap-3 rounded-2xl border p-3 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-accent)] ${
                isActive
                  ? "border-[var(--border-accent)] bg-[var(--card-bg)] shadow-[0_12px_30px_rgba(212,175,55,0.14)] ring-1 ring-[var(--border-accent)]/30"
                  : "border-[var(--border-accent)]/20 bg-[var(--card-bg)] hover:-translate-y-0.5 hover:border-[var(--border-accent)]/50 hover:bg-[var(--card-bg)]"
              }`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--section-bg)] p-1.5">
                <img
                  src={item.image}
                  alt=""
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0">
                <p
                  className={`truncate text-sm font-semibold ${
                    isActive ? "text-[var(--accent-text)]" : "text-[var(--text-primary)]"
                  }`}
                >
                  {item.name}
                </p>
                <p className="truncate text-[11px] text-[var(--text-secondary)]">
                  {item.origin}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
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
