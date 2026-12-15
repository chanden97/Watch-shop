import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";

export default function Checkout() {
  const { user } = useAuth();
  const { cartTotal } = useShop();

  const handleOrder = (event) => {
    event.preventDefault();
    alert("Order placed successfully! 🎉");
  };

  return (
    <section className="store-section min-h-[65vh] text-[var(--text-primary)]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="eyebrow">Almost yours</p>
        <h1 className="font-display mb-8 text-4xl leading-tight sm:mb-10 sm:text-5xl">
          Checkout
        </h1>

        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] md:gap-8">
          <form
            key={user?.id || "guest"}
            onSubmit={handleOrder}
            className="min-w-0 rounded-2xl border border-[var(--border-accent)]/20 bg-[var(--card-bg)] p-5 sm:p-7"
          >
            <h2 className="font-display mb-6 text-2xl text-[var(--accent-text)] sm:text-3xl">
              Customer Information
            </h2>

            <div className="space-y-4">
              <input
                placeholder="Full Name"
                aria-label="Full name"
                autoComplete="name"
                defaultValue={user?.fullName || ""}
                className="shop-control"
                required
              />
              <input
                placeholder="Email"
                aria-label="Email"
                type="email"
                autoComplete="email"
                defaultValue={user?.email || ""}
                className="shop-control"
                required
              />
              <input
                placeholder="Phone"
                aria-label="Phone"
                type="tel"
                autoComplete="tel"
                defaultValue={user?.phone || ""}
                className="shop-control"
                required
              />
              <input
                placeholder="Address"
                aria-label="Address"
                autoComplete="street-address"
                defaultValue={user?.address || ""}
                className="shop-control"
                required
              />
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--text-on-accent)] transition hover:bg-[var(--accent)]"
            >
              Place Order
            </button>
          </form>

          <aside className="rounded-2xl border border-[var(--border-accent)]/20 bg-[var(--card-bg)] p-5 sm:p-7">
            <h2 className="font-display text-2xl text-[var(--accent-text)]">
              Order Summary
            </h2>
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--border-accent)]/20 pt-5 text-sm">
              <span className="text-[var(--text-secondary)]">Subtotal</span>
              <strong className="tabular-nums text-[var(--text-primary)]">
                ${cartTotal.toLocaleString()}
              </strong>
            </div>
            <p className="mt-3 text-xs leading-5 text-[var(--text-secondary)]">
              Shipping and any applicable discounts are confirmed before order completion.
            </p>
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-[var(--border-accent)]/20 pt-5">
              <span className="font-semibold">Total</span>
              <strong className="text-xl tabular-nums text-[var(--accent-text)]">
                ${cartTotal.toLocaleString()}
              </strong>
            </div>
          </aside>
        </div>

        <Link
          to="/shop"
          className="mt-7 inline-flex min-h-11 items-center text-sm text-[var(--text-soft)] underline decoration-[var(--border-accent)]/40 underline-offset-4 transition hover:text-[var(--text-primary)]"
        >
          ← Continue Shopping
        </Link>
      </div>
    </section>
  );
}
