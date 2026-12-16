import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";

function OrderSummary({ cart, cartTotal }) {
  return (
    <aside className="rounded-2xl border border-[var(--border-accent)]/20 bg-[var(--card-bg)] p-5 sm:p-7">
      <h2 className="font-display text-2xl text-[var(--accent-text)]">
        Order Summary
      </h2>
      <div className="mt-5 space-y-3 border-b border-[var(--border-accent)]/20 pb-5">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span className="min-w-0 text-[var(--text-secondary)]">
              {item.name} <span className="text-xs">× {item.quantity}</span>
            </span>
            <strong className="shrink-0 tabular-nums">
              ${(item.price * item.quantity).toLocaleString()}
            </strong>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 text-sm">
        <span className="text-[var(--text-secondary)]">Subtotal</span>
        <strong className="tabular-nums">${cartTotal.toLocaleString()}</strong>
      </div>
      <p className="mt-3 text-xs leading-5 text-[var(--text-secondary)]">
        Shipping and discounts are not applied in this demo checkout.
      </p>
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-[var(--border-accent)]/20 pt-5">
        <span className="font-semibold">Total</span>
        <strong className="text-xl tabular-nums text-[var(--accent-text)]">
          ${cartTotal.toLocaleString()}
        </strong>
      </div>
    </aside>
  );
}

export default function Checkout() {
  const { user } = useAuth();
  const { cart, cartCount, cartTotal, clearCart } = useShop();
  const [step, setStep] = useState("delivery");
  const [paymentMethod, setPaymentMethod] = useState("khqr");
  const [deliveryDetails, setDeliveryDetails] = useState(null);
  const [orderId, setOrderId] = useState("");
  const [completedOrder, setCompletedOrder] = useState(null);

  const handleDeliverySubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setDeliveryDetails({
      name: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
    });
    setOrderId(`WATCH-${Date.now().toString(36).toUpperCase()}`);
    setStep("payment");
  };

  const completeOrder = () => {
    setCompletedOrder({
      id: orderId,
      ...deliveryDetails,
      paymentMethod,
      total: cartTotal,
      itemCount: cartCount,
    });
    clearCart();
  };

  if (completedOrder) {
    const isKhqr = completedOrder.paymentMethod === "khqr";

    return (
      <section className="store-section flex min-h-[65vh] items-center justify-center px-4 py-14 text-[var(--text-primary)]">
        <div className="w-full max-w-xl rounded-2xl border border-[var(--border-accent)]/20 bg-[var(--card-bg)] p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.2)] sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)]/10 text-[var(--accent-text)]">
            <CheckCircle2 aria-hidden="true" size={34} />
          </div>
          <p className="eyebrow mt-6">Demo order complete</p>
          <h1 className="font-display mt-2 text-3xl sm:text-4xl">
            Thank you, {completedOrder.name}
          </h1>
          <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
            {isKhqr
              ? "KHQR demo payment confirmed. No money was transferred."
              : "Your order is confirmed. Payment is due when your order is delivered."}
          </p>
          <div className="mt-7 space-y-3 rounded-xl border border-[var(--border-accent)]/15 bg-[var(--section-bg)] p-5 text-left text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--text-secondary)]">Order number</span>
              <strong className="text-right">{completedOrder.id}</strong>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--text-secondary)]">Payment method</span>
              <strong>{isKhqr ? "KHQR (demo)" : "Cash on delivery"}</strong>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--text-secondary)]">Items</span>
              <strong>{completedOrder.itemCount}</strong>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--text-secondary)]">Deliver to</span>
              <strong className="max-w-[65%] text-right">
                {completedOrder.address}
              </strong>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[var(--border-accent)]/15 pt-3">
              <span className="font-semibold">Total</span>
              <strong className="text-lg tabular-nums text-[var(--accent-text)]">
                ${completedOrder.total.toLocaleString()}
              </strong>
            </div>
          </div>
          <p className="mt-4 text-xs text-[var(--text-secondary)]">
            Demo confirmation only · {completedOrder.email}
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--text-on-accent)] transition hover:brightness-105"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="store-section flex min-h-[65vh] items-center justify-center px-5 py-20 text-center text-[var(--text-primary)]">
        <div className="mx-auto max-w-lg">
          <p className="eyebrow">WATCHLY collection</p>
          <h1 className="font-display text-3xl sm:text-4xl">
            Your cart is empty
          </h1>
          <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
            Add a watch to your cart before checking out.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[var(--text-on-accent)]"
          >
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="store-section min-h-[65vh] text-[var(--text-primary)]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="eyebrow">
          Checkout · Step {step === "delivery" ? "1" : "2"} of 2
        </p>
        <h1 className="font-display mb-8 text-4xl leading-tight sm:mb-10 sm:text-5xl">
          {step === "delivery" ? "Delivery details" : "Payment"}
        </h1>

        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] md:gap-8">
          {step === "delivery" ? (
            <form
              key={user?.id || "guest"}
              onSubmit={handleDeliverySubmit}
              className="min-w-0 rounded-2xl border border-[var(--border-accent)]/20 bg-[var(--card-bg)] p-5 sm:p-7"
            >
              <h2 className="font-display mb-6 text-2xl text-[var(--accent-text)] sm:text-3xl">
                Where should we deliver?
              </h2>
              <div className="space-y-4">
                <input
                  name="fullName"
                  placeholder="Full Name"
                  aria-label="Full name"
                  autoComplete="name"
                  defaultValue={user?.fullName || ""}
                  className="shop-control"
                  required
                />
                <input
                  name="email"
                  placeholder="Email"
                  aria-label="Email"
                  type="email"
                  autoComplete="email"
                  defaultValue={user?.email || ""}
                  className="shop-control"
                  required
                />
                <input
                  name="phone"
                  placeholder="Phone"
                  aria-label="Phone"
                  type="tel"
                  autoComplete="tel"
                  defaultValue={user?.phone || ""}
                  className="shop-control"
                  required
                />
                <textarea
                  name="address"
                  placeholder="Delivery address"
                  aria-label="Delivery address"
                  autoComplete="street-address"
                  defaultValue={user?.address || ""}
                  className="shop-control min-h-24 resize-y"
                  required
                />
              </div>
              <button
                type="submit"
                className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--text-on-accent)] transition hover:brightness-105"
              >
                Continue to payment <ArrowRight aria-hidden="true" size={17} />
              </button>
            </form>
          ) : (
            <div className="min-w-0 rounded-2xl border border-[var(--border-accent)]/20 bg-[var(--card-bg)] p-5 sm:p-7">
              <button
                type="button"
                onClick={() => setStep("delivery")}
                className="mb-6 inline-flex min-h-10 items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                <ArrowLeft aria-hidden="true" size={16} /> Back to delivery
              </button>

              <h2 className="font-display mb-5 text-2xl text-[var(--accent-text)] sm:text-3xl">
                Choose payment method
              </h2>

              <div className="space-y-3">
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-accent)]/30 bg-[var(--section-bg)] p-4 transition has-[:checked]:border-[var(--border-accent)] has-[:checked]:bg-[var(--accent)]/[0.08]">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="khqr"
                    checked={paymentMethod === "khqr"}
                    onChange={() => setPaymentMethod("khqr")}
                    className="mt-1 accent-[var(--accent)]"
                  />
                  <QrCode
                    aria-hidden="true"
                    size={19}
                    className="mt-0.5 shrink-0 text-[var(--accent-text)]"
                  />
                  <span>
                    <span className="block text-sm font-semibold">
                      KHQR · Demo
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[var(--text-secondary)]">
                      View a sample QR and simulate confirmation.
                    </span>
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-accent)]/30 bg-[var(--section-bg)] p-4 transition has-[:checked]:border-[var(--border-accent)] has-[:checked]:bg-[var(--accent)]/[0.08]">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="delivery"
                    checked={paymentMethod === "delivery"}
                    onChange={() => setPaymentMethod("delivery")}
                    className="mt-1 accent-[var(--accent)]"
                  />
                  <Banknote
                    aria-hidden="true"
                    size={19}
                    className="mt-0.5 shrink-0 text-[var(--accent-text)]"
                  />
                  <span>
                    <span className="block text-sm font-semibold">
                      Cash on delivery
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[var(--text-secondary)]">
                      Pay when your order arrives.
                    </span>
                  </span>
                </label>
              </div>

              {paymentMethod === "khqr" ? (
                <div className="mt-5 rounded-xl border border-[var(--border-accent)]/20 bg-[var(--section-bg)] p-5 text-center">
                  <p className="text-sm font-semibold">Scan this demo QR</p>
                  <div className="mx-auto mt-4 inline-flex rounded-xl bg-white p-3">
                    <QRCodeSVG
                      value={JSON.stringify({
                        type: "WATCHLY_KHQR_DEMO_NOT_PAYABLE",
                        orderId,
                        amount: cartTotal,
                        currency: "USD",
                      })}
                      size={192}
                      level="M"
                      title="Watchly demo QR code, not a payment code"
                    />
                  </div>
                  <p className="mt-3 text-xs font-medium text-[var(--accent-text)]">
                    Order {orderId} · ${cartTotal.toLocaleString()} USD
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[var(--text-secondary)]">
                    Demo only — this is not a valid or payable KHQR code.
                    Scanning it will not transfer money.
                  </p>
                </div>
              ) : (
                <p className="mt-5 rounded-xl border border-[var(--border-accent)]/20 bg-[var(--section-bg)] p-4 text-sm leading-6 text-[var(--text-secondary)]">
                  No payment is collected now. Pay your order total when it is
                  delivered.
                </p>
              )}

              <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-[var(--text-secondary)]">
                <ShieldCheck
                  aria-hidden="true"
                  size={16}
                  className="mt-0.5 shrink-0 text-[var(--accent-text)]"
                />
                Demo checkout only. No payment is processed or payment details
                are stored.
              </p>
              <button
                type="button"
                onClick={completeOrder}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--text-on-accent)] transition hover:brightness-105"
              >
                {paymentMethod === "khqr"
                  ? "Simulate KHQR payment"
                  : "Place cash-on-delivery order"}
              </button>
            </div>
          )}

          <OrderSummary cart={cart} cartTotal={cartTotal} />
        </div>

        {step === "delivery" && (
          <Link
            to="/cart"
            className="mt-7 inline-flex min-h-11 items-center text-sm text-[var(--text-soft)] underline decoration-[var(--border-accent)]/40 underline-offset-4 transition hover:text-[var(--text-primary)]"
          >
            <ArrowLeft aria-hidden="true" size={15} className="mr-2" />
            Back to cart
          </Link>
        )}
      </div>
    </section>
  );
}
