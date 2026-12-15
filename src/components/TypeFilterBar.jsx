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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-text)]">
            Categories
          </p>
          <h2 className="font-display mt-1 text-2xl text-[var(--text-primary)]">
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
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-accent)] ${
            selectedType === "All"
              ? "border-[var(--border-accent)] bg-[var(--accent)] font-semibold text-[var(--text-on-accent)]"
              : "border-[var(--border-accent)]/25 bg-[var(--card-bg)] text-[var(--text-soft)] hover:border-[var(--border-accent)]/55 hover:text-[var(--text-primary)]"
          }`}
        >
          <span>All Types</span>
          <span
            className={`rounded-full px-2 py-0.5 text-xs ${
              selectedType === "All"
                ? "bg-[var(--section-bg)]/15 text-[var(--text-on-accent)]"
                : "bg-[var(--section-bg)] text-[var(--text-secondary)]"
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
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-accent)] ${
                isActive
                  ? "border-[var(--border-accent)] bg-[var(--accent)] font-semibold text-[var(--text-on-accent)]"
                  : "border-[var(--border-accent)]/25 bg-[var(--card-bg)] text-[var(--text-soft)] hover:border-[var(--border-accent)]/55 hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{category.name}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive
                    ? "bg-[var(--section-bg)]/15 text-[var(--text-on-accent)]"
                    : "bg-[var(--section-bg)] text-[var(--text-secondary)]"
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
