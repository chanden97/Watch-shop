import {
  AtSign,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
} from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Categories", to: "/shop" },
  { label: "Wishlist", to: "/wishlist" },
  { label: "Cart", to: "/cart" },
];

const supportLinks = [
  { label: "FAQ", subject: "FAQ" },
  { label: "Shipping Policy", subject: "Shipping policy" },
  { label: "Return Policy", subject: "Return policy" },
  { label: "Terms & Conditions", subject: "Terms and conditions" },
];

const socialIcons = [
  { label: "Instagram", Icon: AtSign },
  { label: "Facebook", Icon: MessageCircle },
  { label: "YouTube", Icon: Play },
];

const footerLinkClass =
  "text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-text)]";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-accent)]/20 bg-[var(--section-bg)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-2 md:gap-12 lg:grid-cols-4 lg:px-8">
        <div>
          <Link
            to="/"
            aria-label="WATCHLY home"
            className="inline-flex rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--border-accent)]"
          >
            <img
              src="/images/logo.png"
              alt="WATCHLY"
              className="h-12 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-[var(--text-secondary)]">
            Luxury watches for a better tomorrow. More than time, it&apos;s a
            lifestyle.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {socialIcons.map(({ label, Icon }) => (
              <span
                key={label}
                role="img"
                aria-label={label}
                title={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[var(--accent-text)]"
              >
                <Icon aria-hidden="true" size={16} />
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--text-secondary)]">Social links coming soon</p>
        </div>

        <div>
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Quick Links
          </h2>
          <ul className="space-y-3">
            {quickLinks.map(({ label, to }) => (
              <li key={label}>
                <Link to={to} className={footerLinkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Customer Service
          </h2>
          <ul className="space-y-3">
            <li>
              <Link to="/contact" className={footerLinkClass}>
                Contact Us
              </Link>
            </li>
            {supportLinks.map(({ label, subject }) => (
              <li key={label}>
                <a
                  href={`mailto:support@watchly.com?subject=${encodeURIComponent(subject)}`}
                  className={footerLinkClass}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Get in Touch
          </h2>
          <ul className="space-y-4 text-sm text-[var(--text-secondary)]">
            <li className="flex items-start gap-3">
              <MapPin
                aria-hidden="true"
                size={17}
                className="mt-0.5 shrink-0 text-[var(--accent-text)]"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Phnom+Penh%2C+Cambodia"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--accent-text)]"
              >
                Phnom Penh, Cambodia
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone
                aria-hidden="true"
                size={16}
                className="mt-0.5 shrink-0 text-[var(--accent-text)]"
              />
              <span>+855 XX XXX XXX</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail
                aria-hidden="true"
                size={16}
                className="mt-0.5 shrink-0 text-[var(--accent-text)]"
              />
              <a
                href="mailto:support@watchly.com"
                className="break-all transition-colors hover:text-[var(--accent-text)]"
              >
                support@watchly.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock3
                aria-hidden="true"
                size={16}
                className="mt-0.5 shrink-0 text-[var(--accent-text)]"
              />
              <span>Mon–Sat, 8:00 AM–5:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.08] px-5 py-5 text-center text-xs text-[var(--text-secondary)] sm:px-6">
        © 2026 WATCHLY. All rights reserved.
      </div>
    </footer>
  );
}
