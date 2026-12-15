import { getUserInitials } from "../utils/profileImage";

export default function UserAvatar({
  src,
  name,
  email,
  sizeClass = "h-10 w-10 text-xs",
  className = "",
}) {
  const initials = getUserInitials(name, email);

  if (src) {
    return (
      <img
        src={src}
        alt={name ? `${name}'s profile picture` : "User profile picture"}
        className={`${sizeClass} shrink-0 rounded-full border border-[var(--border-accent)]/60 bg-[var(--section-bg)] object-cover object-center ${className}`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${sizeClass} inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--border-accent)]/60 bg-gradient-to-br from-[#4a3122] to-[var(--image-overlay)] font-semibold tracking-wider text-[var(--accent-text)] ${className}`}
    >
      {initials}
    </span>
  );
}
