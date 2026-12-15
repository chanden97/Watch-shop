import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";
import { useTheme } from "../context/ThemeContext.js";
import UserAvatar from "./UserAvatar";

const linkClass = ({ isActive }) =>
  `inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors ${
    isActive ? "text-[var(--accent-text)]" : "text-[var(--text-primary)]/85 hover:text-[var(--accent-text)]"
  }`;

function CountBadge({ children }) {
  return (
    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1.5 text-[10px] font-bold leading-none text-[var(--text-on-accent)]">
      {children}
    </span>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;
  const label = `Switch to ${nextTheme === "light" ? "Light" : "Dark"} Mode`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={label}
      aria-pressed={theme === "light"}
      title={label}
    >
      <Icon aria-hidden="true" size={19} className="theme-toggle-icon" />
    </button>
  );
}

export default function Navbar() {
  const { user } = useAuth();
  const { cartCount, wishlist } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--border-accent)]/20 bg-[var(--nav-bg)]/95 text-[var(--text-primary)] shadow-[0_8px_28px_rgba(0,0,0,0.18)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8">
        <Link
          to="/shop"
          onClick={closeMenu}
          aria-label="WATCHLY shop"
          className="shrink-0 rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--border-accent)]"
        >
          <img
            src="/images/logo.png"
            alt="WATCHLY"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-8">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/shop" className={linkClass}>Shop</NavLink>
          <NavLink to="/wishlist" className={linkClass}>
            Wishlist <CountBadge>{wishlist.length}</CountBadge>
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart <CountBadge>{cartCount}</CountBadge>
          </NavLink>
          <NavLink to="/contact" className={linkClass}>Contact Us</NavLink>
        </div>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Link
            to="/shop"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--border-accent)]/55 px-4 py-2 text-sm font-medium text-[var(--text-soft)] transition-colors hover:border-[var(--border-accent)] hover:bg-[var(--accent)]/10 hover:text-[var(--text-primary)]"
          >
            Explore
          </Link>
          <ThemeToggle />
          {user ? (
            <Link
              to="/profile"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[var(--border-accent)]/45 bg-[var(--card-bg)]/90 py-1.5 pl-1.5 pr-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)] hover:bg-[var(--card-bg)]"
            >
              <UserAvatar
                src={user.profilePicture}
                name={user.fullName}
                email={user.email}
                sizeClass="h-8 w-8 text-xs"
              />
              <span className="max-w-28 truncate">{user.fullName}</span>
            </Link>
          ) : (
            <Link
              to="/login"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-[var(--text-on-accent)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              Login
            </Link>
          )}
        </div>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-accent)]/30 text-[var(--text-soft)] transition hover:bg-[var(--card-bg)] focus-visible:outline-2 focus-visible:outline-[var(--border-accent)]"
          >
            {menuOpen ? (
              <X aria-hidden="true" size={21} />
            ) : (
              <Menu aria-hidden="true" size={21} />
            )}
          </button>
        </div>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="order-3 grid w-full grid-cols-2 gap-x-5 gap-y-1 border-t border-[var(--border-accent)]/15 pb-2 pt-3 lg:hidden"
          >
            <NavLink to="/" end onClick={closeMenu} className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/shop" onClick={closeMenu} className={linkClass}>
              Shop
            </NavLink>
            <NavLink to="/wishlist" onClick={closeMenu} className={linkClass}>
              Wishlist <CountBadge>{wishlist.length}</CountBadge>
            </NavLink>
            <NavLink to="/cart" onClick={closeMenu} className={linkClass}>
              Cart <CountBadge>{cartCount}</CountBadge>
            </NavLink>
            <NavLink to="/contact" onClick={closeMenu} className={linkClass}>
              Contact Us
            </NavLink>
            <Link
              to="/shop"
              onClick={closeMenu}
              className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--accent-text)]"
            >
              Explore
            </Link>
            {user ? (
              <Link
                to="/profile"
                onClick={closeMenu}
                className="my-1 inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[var(--border-accent)]/45 bg-[var(--card-bg)] px-3 py-1 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)] hover:bg-[var(--card-bg)]"
              >
                <UserAvatar
                  src={user.profilePicture}
                  name={user.fullName}
                  email={user.email}
                  sizeClass="h-6 w-6 text-[10px]"
                />
                <span className="truncate">{user.fullName}</span>
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={closeMenu}
                className="my-1 inline-flex min-h-10 items-center justify-center rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--text-on-accent)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
