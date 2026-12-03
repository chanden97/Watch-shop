export default function TypeFilterBar({
  categories,
  selectedType,
  onSelectType,
  countsByType,
  totalCount,
}) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
            Categories
          </p>
          <h2 className="font-display mt-1 text-2xl text-[#fff8ed]">
            Watch Types
          </h2>
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter watches by type"
        className="flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          onClick={() => onSelectType("All")}
          aria-pressed={selectedType === "All"}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
            selectedType === "All"
              ? "border-[#d4af37] bg-[#d4af37] font-semibold text-[#24160f]"
              : "border-[#d4af37]/25 bg-[#38251b] text-[#e8d5a3] hover:border-[#d4af37]/55 hover:text-[#fff8ed]"
          }`}
        >
          <span>All Types</span>
          <span
            className={`rounded-full px-2 py-0.5 text-xs ${
              selectedType === "All"
                ? "bg-[#24160f]/15 text-[#24160f]"
                : "bg-[#24160f] text-[#c4b08e]"
            }`}
          >
            {totalCount}
          </span>
        </button>

        {categories.map((category) => {
          const isActive = selectedType === category.name;
          const count = countsByType[category.name] || 0;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectType(isActive ? "All" : category.name)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
                isActive
                  ? "border-[#d4af37] bg-[#d4af37] font-semibold text-[#24160f]"
                  : "border-[#d4af37]/25 bg-[#38251b] text-[#e8d5a3] hover:border-[#d4af37]/55 hover:text-[#fff8ed]"
              }`}
            >
              <span>{category.name}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive
                    ? "bg-[#24160f]/15 text-[#24160f]"
                    : "bg-[#24160f] text-[#c4b08e]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
