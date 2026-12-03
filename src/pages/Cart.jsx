import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { useToast } from "../context/ToastContext";

function QuantityControl({ item, onQuantityChange }) {
  return (
    <div
      className="inline-flex h-10 items-center rounded-full border border-[#d4af37]/30 bg-[#24160f]"
      aria-label={`Quantity for ${item.name}`}
    >
      <button
        type="button"
        onClick={() => onQuantityChange(item, "decrease")}
        aria-label={`Decrease ${item.name} quantity`}
        className="inline-flex h-9 w-10 items-center justify-center rounded-l-full text-[#e8c76a] transition hover:bg-[#463124]"
      >
        <Minus aria-hidden="true" size={15} />
      </button>
      <span className="min-w-8 text-center text-sm font-semibold tabular-nums text-[#fff8ed]">
        {item.quantity}
      </span>
      <button
        type="button"
        onClick={() => onQuantityChange(item, "increase")}
        aria-label={`Increase ${item.name} quantity`}
        className="inline-flex h-9 w-10 items-center justify-center rounded-r-full text-[#e8c76a] transition hover:bg-[#463124]"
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
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#38251b] text-[#e8c76a] shadow-[0_12px_36px_rgba(0,0,0,0.2)]">
            <ShoppingBag aria-hidden="true" size={32} strokeWidth={1.5} />
          </div>
          <p className="eyebrow mt-7">WATCHLY collection</p>
          <h1 className="font-display text-3xl leading-tight text-[#fff8ed] sm:text-4xl">
            Your Cart is Waiting
          </h1>
          <p className="mt-4 text-sm leading-7 text-[#c4b08e] sm:text-base">
            Discover a timeless piece that matches your style.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d4af37] px-7 py-3 text-sm font-semibold tracking-[0.08em] text-[#24160f] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e8c76a]"
          >
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="store-section min-h-[65vh] text-[#fff8ed]">
      <div className="section-shell py-10 sm:py-14">
        <header className="mb-9 flex flex-col gap-5 border-b border-[#d4af37]/15 pb-7 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">A considered collection</p>
            <h1 className="font-display text-4xl leading-tight text-[#fff8ed] sm:text-5xl">
              Your Shopping Cart
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#c4b08e] sm:text-base">
              Every second deserves something exceptional.
            </p>
          </div>
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d4af37]/25 bg-[#38251b] px-4 py-2 text-sm text-[#c4b08e]">
            <ShoppingBag aria-hidden="true" size={16} className="text-[#e8c76a]" />
            <span className="font-semibold text-[#fff8ed]">{cartCount}</span>
            {cartCount === 1 ? "item" : "items"}
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          <div className="min-w-0 space-y-4">
            {cart.map((item) => (
              <article
                key={item.id}
                className="group grid min-w-0 gap-4 rounded-[18px] border border-[#d4af37]/[0.22] bg-[#38251b] p-4 shadow-[0_14px_38px_rgba(0,0,0,0.18)] transition duration-300 hover:border-[#d4af37]/45 hover:shadow-[0_18px_42px_rgba(0,0,0,0.24),0_0_22px_rgba(212,175,55,0.06)] sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5 sm:p-5 md:grid-cols-[132px_minmax(0,1fr)_auto] md:items-center"
              >
                <Link
                  to={`/product/${item.id}`}
                  aria-label={`View ${item.brand} ${item.name}`}
                  className="flex h-32 items-center justify-center overflow-hidden rounded-xl border border-[#d4af37]/10 bg-[#463124] p-3 sm:h-32"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </Link>

                <div className="flex min-w-0 flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8c76a]">
                    {item.brand}
                  </p>
                  <Link to={`/product/${item.id}`} className="mt-1 w-fit max-w-full">
                    <h2 className="truncate text-lg font-medium text-[#fff8ed] transition-colors hover:text-[#e8c76a] sm:text-xl">
                      {item.name}
                    </h2>
                  </Link>
                  <span className="mt-2 text-lg font-semibold tabular-nums text-[#e8c76a]">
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
              className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#e8d5a3] transition-colors hover:text-[#fff8ed]"
            >
              <ArrowLeft aria-hidden="true" size={16} />
              Continue shopping
            </Link>
          </div>

          <aside className="rounded-[20px] border border-[#d4af37]/25 bg-[#2b1b14] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.24)] sm:p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl text-[#e8c76a]">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 border-b border-[#d4af37]/20 pb-5">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[#c4b08e]">Subtotal</span>
                <span className="font-medium tabular-nums text-[#fff8ed]">
                  ${cartTotal.toLocaleString()}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="text-[#c4b08e]">Shipping</span>
                <span className="text-right text-xs leading-5 text-[#a99a83]">
                  Calculated at checkout
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[#c4b08e]">Discount</span>
                <span className="text-[#a99a83]">—</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 py-5">
              <span className="text-base font-semibold text-[#fff8ed]">Total</span>
              <span className="text-xl font-bold tabular-nums text-[#e8c76a]">
                ${cartTotal.toLocaleString()}
              </span>
            </div>

            <p className="-mt-2 text-xs leading-5 text-[#a99a83]">
              Shipping and any applicable discounts are confirmed at checkout.
            </p>

            <Link
              to="/checkout"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#d4af37] px-5 py-3 text-center text-sm font-bold tracking-[0.08em] text-[#24160f] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e8c76a] hover:shadow-[0_12px_28px_rgba(212,175,55,0.18)]"
            >
              PROCEED TO CHECKOUT
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
