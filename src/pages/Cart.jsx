import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { useToast } from "../context/ToastContext";

function QuantityControl({ item, onQuantityChange }) {
  return (
    <div
      className="inline-flex h-10 items-center rounded-full border border-[var(--border-accent)]/30 bg-[var(--section-bg)]"
      aria-label={`Quantity for ${item.name}`}
    >
      <button
        type="button"
        onClick={() => onQuantityChange(item, "decrease")}
        aria-label={`Decrease ${item.name} quantity`}
        className="inline-flex h-9 w-10 items-center justify-center rounded-l-full text-[var(--accent-text)] transition hover:bg-[var(--card-bg)]"
      >
        <Minus aria-hidden="true" size={15} />
      </button>
      <span className="min-w-8 text-center text-sm font-semibold tabular-nums text-[var(--text-primary)]">
        {item.quantity}
      </span>
      <button
        type="button"
        onClick={() => onQuantityChange(item, "increase")}
        aria-label={`Increase ${item.name} quantity`}
        className="inline-flex h-9 w-10 items-center justify-center rounded-r-full text-[var(--accent-text)] transition hover:bg-[var(--card-bg)]"
      >
        <Plus aria-hidden="true" size={15} />
      </button>
    </div>
  );
}

export default function Cart() {
  const {
    cart,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useShop();
  const { notify } = useToast();

  const handleQuantityChange = (item, direction) => {
    if (direction === "increase") {
      increaseQuantity(item.id);
      notify({
        type: "success",
        title: "Cart Updated!",
        message: `Quantity updated for ${item.name}.`,
        product: item,
        actionLabel: "View Cart",
        actionTo: "/cart",
      });
      return;
    }

    decreaseQuantity(item.id);
    notify({
      type: "success",
      title: item.quantity === 1 ? "Item Removed!" : "Cart Updated!",
      message:
        item.quantity === 1
          ? `${item.name} has been removed from your cart.`
          : `Quantity updated for ${item.name}.`,
      product: item,
      actionLabel: "View Cart",
      actionTo: "/cart",
    });
  };

  const handleRemove = (item) => {
    removeFromCart(item.id);
    notify({
      type: "success",
      title: "Item Removed!",
      message: `${item.name} has been removed from your cart.`,
      product: item,
      actionLabel: "Continue Shopping",
      actionTo: "/shop",
    });
  };

  if (cart.length === 0) {
    return (
      <section className="store-section flex min-h-[65vh] items-center justify-center px-5 py-20 text-center">
        <div className="mx-auto max-w-lg">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border-accent)]/30 bg-[var(--card-bg)] text-[var(--accent-text)] shadow-[0_12px_36px_rgba(0,0,0,0.2)]">
            <ShoppingBag aria-hidden="true" size={32} strokeWidth={1.5} />
          </div>
          <p className="eyebrow mt-7">WATCHLY collection</p>
          <h1 className="font-display text-3xl leading-tight text-[var(--text-primary)] sm:text-4xl">
            Your Cart is Waiting
          </h1>
          <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
            Discover a timeless piece that matches your style.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold tracking-[0.08em] text-[var(--text-on-accent)] transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent)]"
          >
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="store-section min-h-[65vh] text-[var(--text-primary)]">
      <div className="section-shell py-10 sm:py-14">
        <header className="mb-9 flex flex-col gap-5 border-b border-[var(--border-accent)]/15 pb-7 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">A considered collection</p>
            <h1 className="font-display text-4xl leading-tight text-[var(--text-primary)] sm:text-5xl">
              Your Shopping Cart
            </h1>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
              Every second deserves something exceptional.
            </p>
          </div>
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-accent)]/25 bg-[var(--card-bg)] px-4 py-2 text-sm text-[var(--text-secondary)]">
            <ShoppingBag aria-hidden="true" size={16} className="text-[var(--accent-text)]" />
            <span className="font-semibold text-[var(--text-primary)]">{cartCount}</span>
            {cartCount === 1 ? "item" : "items"}
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          <div className="min-w-0 space-y-4">
            {cart.map((item) => (
              <article
                key={item.id}
                className="group grid min-w-0 gap-4 rounded-[18px] border border-[var(--border-accent)]/[0.22] bg-[var(--card-bg)] p-4 shadow-[0_14px_38px_rgba(0,0,0,0.18)] transition duration-300 hover:border-[var(--border-accent)]/45 hover:shadow-[0_18px_42px_rgba(0,0,0,0.24),0_0_22px_rgba(212,175,55,0.06)] sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5 sm:p-5 md:grid-cols-[132px_minmax(0,1fr)_auto] md:items-center"
              >
                <Link
                  to={`/product/${item.id}`}
                  aria-label={`View ${item.brand} ${item.name}`}
                  className="flex h-32 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-accent)]/10 bg-[var(--card-bg)] p-3 sm:h-32"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </Link>

                <div className="flex min-w-0 flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)]">
                    {item.brand}
                  </p>
                  <Link to={`/product/${item.id}`} className="mt-1 w-fit max-w-full">
                    <h2 className="truncate text-lg font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)] sm:text-xl">
                      {item.name}
                    </h2>
                  </Link>
                  <span className="mt-2 text-lg font-semibold tabular-nums text-[var(--accent-text)]">
                    ${item.price.toLocaleString()}
                  </span>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 md:hidden">
                    <QuantityControl
                      item={item}
                      onQuantityChange={handleQuantityChange}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemove(item)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm text-[#d99a89] transition hover:bg-red-950/25 hover:text-[#f0b5a7]"
                    >
                      <Trash2 aria-hidden="true" size={15} />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="hidden items-center gap-5 md:flex">
                  <QuantityControl
                    item={item}
                    onQuantityChange={handleQuantityChange}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(item)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#d99a89] transition hover:bg-red-950/30 hover:text-[#f0b5a7]"
                  >
                    <Trash2 aria-hidden="true" size={17} />
                  </button>
                </div>
              </article>
            ))}

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--text-primary)]"
            >
              <ArrowLeft aria-hidden="true" size={16} />
              Continue shopping
            </Link>
          </div>

          <aside className="rounded-[20px] border border-[var(--border-accent)]/25 bg-[var(--card-bg)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.24)] sm:p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl text-[var(--accent-text)]">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 border-b border-[var(--border-accent)]/20 pb-5">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[var(--text-secondary)]">Subtotal</span>
                <span className="font-medium tabular-nums text-[var(--text-primary)]">
                  ${cartTotal.toLocaleString()}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="text-[var(--text-secondary)]">Shipping</span>
                <span className="text-right text-xs leading-5 text-[var(--text-secondary)]">
                  Calculated at checkout
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[var(--text-secondary)]">Discount</span>
                <span className="text-[var(--text-secondary)]">—</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 py-5">
              <span className="text-base font-semibold text-[var(--text-primary)]">Total</span>
              <span className="text-xl font-bold tabular-nums text-[var(--accent-text)]">
                ${cartTotal.toLocaleString()}
              </span>
            </div>

            <p className="-mt-2 text-xs leading-5 text-[var(--text-secondary)]">
              Shipping and any applicable discounts are confirmed at checkout.
            </p>

            <Link
              to="/checkout"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-center text-sm font-bold tracking-[0.08em] text-[var(--text-on-accent)] transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:shadow-[0_12px_28px_rgba(212,175,55,0.18)]"
            >
              PROCEED TO CHECKOUT
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
