import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  Camera,
  Check,
  Heart,
  LogOut,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
  Trash2,
  Upload,
  UserRound,
} from "lucide-react";
import UserAvatar from "../components/UserAvatar";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";
import { useToast } from "../context/ToastContext";
import { processProfileImageFile } from "../utils/profileImage";

export default function Profile() {
  const { user, isAuthenticated, updateProfile, updateProfilePicture, logout } =
    useAuth();
  const { cartCount, cartTotal, wishlist } = useShop();
  const { notify } = useToast();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [draft, setDraft] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUpdatingPhoto, setIsUpdatingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace state={{ from: "/profile" }} />;
  }

  const fullName = draft?.fullName ?? (user.fullName || "");
  const phone = draft?.phone ?? (user.phone || "");
  const address = draft?.address ?? (user.address || "");
  const bio = draft?.bio ?? (user.bio || "");

  const updateDraftField = (field, value) => {
    setDraft((current) => ({
      fullName: current?.fullName ?? (user.fullName || ""),
      phone: current?.phone ?? (user.phone || ""),
      address: current?.address ?? (user.address || ""),
      bio: current?.bio ?? (user.bio || ""),
      [field]: value,
    }));
  };

  const handleSelectedFile = async (file) => {
    if (!file) return;
    setPhotoError("");
    setIsUpdatingPhoto(true);

    try {
      const dataUrl = await processProfileImageFile(file);
      const result = updateProfilePicture(dataUrl);
      if (!result.success) {
        setPhotoError(result.error || "Could not save your profile picture.");
        return;
      }
      notify({
        type: "success",
        title: "Profile picture updated",
        message: "Your selected picture is now set as your profile picture.",
      });
    } catch (error) {
      setPhotoError(error.message || "Unable to load selected image.");
    } finally {
      setIsUpdatingPhoto(false);
    }
  };

  const handleFileInputChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    handleSelectedFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    handleSelectedFile(file);
  };

  const handleRemovePicture = () => {
    setPhotoError("");
    const result = updateProfilePicture("");
    if (result.success) {
      notify({
        type: "info",
        title: "Profile picture removed",
        message: "Your profile reverted to your monogram initials.",
      });
    }
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    setFormError("");

    if (!fullName.trim()) {
      setFormError("Full name cannot be empty.");
      return;
    }

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    updateProfile({
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      bio: bio.trim(),
    });
    setDraft(null);
    setIsSaving(false);

    notify({
      type: "success",
      title: "Profile saved",
      message: "Your personal details have been updated.",
    });
  };

  const handleLogout = () => {
    logout();
    notify({
      type: "info",
      title: "Signed out",
      message: "You have been signed out of your WATCHLY profile.",
    });
    navigate("/login", { replace: true });
  };

  const joinedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Today";

  return (
    <section className="relative isolate min-h-[calc(100vh-120px)] overflow-hidden bg-[radial-gradient(ellipse_at_15%_15%,rgba(212,175,55,0.12),transparent_36%),radial-gradient(ellipse_at_85%_85%,rgba(93,56,35,0.42),transparent_42%),linear-gradient(135deg,#1b100c_0%,#24160f_52%,#180f0b_100%)] px-4 py-10 text-[#fff8ed] sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
              {user.memberTier || "Private Client"}
            </p>
            <h1 className="font-display mt-2 text-4xl leading-tight text-[#fffaf0] sm:text-5xl">
              My Profile
            </h1>
            <p className="mt-2 text-sm text-[#e8d5a3]/70">
              Member since {joinedDate}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e8d5a3]/25 bg-[#2b1b14]/80 px-5 py-2.5 text-sm font-medium text-[#e8d5a3] transition hover:border-red-300/40 hover:bg-red-950/30 hover:text-red-200 focus-visible:outline-2 focus-visible:outline-[#d4af37]"
          >
            <LogOut aria-hidden="true" size={16} />
            Sign Out
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left Column: Profile Picture & Collector Summary */}
          <div className="space-y-6">
            <div
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`rounded-[26px] border p-6 shadow-[0_25px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl transition sm:p-8 ${
                isDragging
                  ? "border-[#d4af37] bg-[#38251b]/90 ring-4 ring-[#d4af37]/15"
                  : "border-[#e8d5a3]/15 bg-[#2b1b14]/80"
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <UserAvatar
                    src={user.profilePicture}
                    name={user.fullName}
                    email={user.email}
                    sizeClass="h-32 w-32 text-3xl shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUpdatingPhoto}
                    aria-label="Select profile picture"
                    className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#24160f] bg-gradient-to-br from-[#e1c15f] to-[#b88b25] text-[#24160d] shadow-lg transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8d5a3] disabled:opacity-60"
                  >
                    <Camera aria-hidden="true" size={18} />
                  </button>
                </div>

                <h2 className="font-display mt-5 text-2xl text-[#fffaf0] sm:text-3xl">
                  {user.fullName}
                </h2>
                <p className="mt-1 text-sm text-[#e8d5a3]/75">{user.email}</p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInputChange}
                  className="hidden"
                  aria-label="Upload profile picture"
                />

                {!user.profilePicture && (
                  <div className="mt-5 flex w-full items-start gap-3 rounded-2xl border border-[#d4af37]/30 bg-[#d4af37]/[0.08] p-4 text-left">
                    <Sparkles
                      aria-hidden="true"
                      size={18}
                      className="mt-0.5 shrink-0 text-[#e8c76a]"
                    />
                    <p className="text-xs leading-5 text-[#f4ead5]">
                      Your profile is active! Select a picture from your device
                      or drop an image here to set your profile picture.
                    </p>
                  </div>
                )}

                {photoError && (
                  <p
                    role="alert"
                    className="mt-4 w-full rounded-xl border border-red-300/25 bg-red-950/35 px-4 py-2.5 text-xs text-red-200"
                  >
                    {photoError}
                  </p>
                )}

                <div className="mt-6 flex w-full flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUpdatingPhoto}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b88b25] via-[#e1c15f] to-[#c49a36] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#24160d] shadow-[0_10px_28px_rgba(212,175,55,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(212,175,55,0.28)] disabled:opacity-60"
                  >
                    <Upload aria-hidden="true" size={15} />
                    {isUpdatingPhoto
                      ? "Updating..."
                      : user.profilePicture
                        ? "Change Picture"
                        : "Select Picture"}
                  </button>

                  {user.profilePicture && (
                    <button
                      type="button"
                      onClick={handleRemovePicture}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#e8d5a3]/20 bg-[#180f0b]/55 px-4 py-2.5 text-xs font-medium text-[#e8d5a3]/80 transition hover:border-red-300/35 hover:bg-red-950/30 hover:text-red-200"
                    >
                      <Trash2 aria-hidden="true" size={15} />
                      Remove
                    </button>
                  )}
                </div>

                <p className="mt-3 text-xs text-[#e8d5a3]/50">
                  Supports JPG, PNG, WebP, or GIF. Drag &amp; drop an image anywhere on this card.
                </p>
              </div>
            </div>

            {/* Activity Summary */}
            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/wishlist"
                className="group rounded-2xl border border-[#e8d5a3]/15 bg-[#2b1b14]/75 p-5 transition hover:border-[#d4af37]/45 hover:bg-[#38251b]"
              >
                <div className="flex items-center justify-between text-[#e8c76a]">
                  <Heart aria-hidden="true" size={20} />
                  <span className="text-2xl font-bold tabular-nums text-[#fffaf0]">
                    {wishlist.length}
                  </span>
                </div>
                <p className="mt-3 text-sm font-medium text-[#f4ead5]">
                  Wishlist Pieces
                </p>
                <p className="mt-0.5 text-xs text-[#e8d5a3]/60 group-hover:text-[#e8c76a]">
                  View saved watches →
                </p>
              </Link>

              <Link
                to="/cart"
                className="group rounded-2xl border border-[#e8d5a3]/15 bg-[#2b1b14]/75 p-5 transition hover:border-[#d4af37]/45 hover:bg-[#38251b]"
              >
                <div className="flex items-center justify-between text-[#e8c76a]">
                  <ShoppingBag aria-hidden="true" size={20} />
                  <span className="text-2xl font-bold tabular-nums text-[#fffaf0]">
                    {cartCount}
                  </span>
                </div>
                <p className="mt-3 text-sm font-medium text-[#f4ead5]">
                  Shopping Bag
                </p>
                <p className="mt-0.5 text-xs text-[#e8d5a3]/60 group-hover:text-[#e8c76a]">
                  ${cartTotal.toLocaleString()} subtotal →
                </p>
              </Link>
            </div>
          </div>

          {/* Right Column: Editable Personal Details */}
          <form
            onSubmit={handleSaveProfile}
            noValidate
            className="rounded-[26px] border border-[#e8d5a3]/15 bg-[#2b1b14]/80 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8"
          >
            <div className="mb-6 border-b border-[#e8d5a3]/10 pb-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#d4af37]">
                Account Information
              </p>
              <h2 className="font-display mt-2 text-2xl text-[#fffaf0] sm:text-3xl">
                Personal Details
              </h2>
              <p className="mt-1.5 text-sm text-[#e8d5a3]/70">
                Keep your collector profile and delivery details up to date.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="profile-name"
                  className="mb-2 block text-sm font-medium text-[#f4ead5]"
                >
                  Full name
                </label>
                <div className="relative">
                  <UserRound
                    aria-hidden="true"
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#e8d5a3]/45"
                  />
                  <input
                    id="profile-name"
                    type="text"
                    value={fullName}
                    onChange={(event) => {
                      updateDraftField("fullName", event.target.value);
                      setFormError("");
                    }}
                    placeholder="Your full name"
                    className="h-12 w-full rounded-xl border border-[#e8d5a3]/20 bg-[#180f0b]/55 pl-11 pr-4 text-sm text-[#fffaf0] outline-none transition placeholder:text-[#e8d5a3]/35 focus:border-[#d4af37]/75 focus:bg-[#180f0b]/75 focus:ring-4 focus:ring-[#d4af37]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-email"
                  className="mb-2 block text-sm font-medium text-[#f4ead5]"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#e8d5a3]/35"
                  />
                  <input
                    id="profile-email"
                    type="email"
                    value={user.email}
                    disabled
                    className="h-12 w-full cursor-not-allowed rounded-xl border border-[#e8d5a3]/10 bg-[#180f0b]/35 pl-11 pr-4 text-sm text-[#e8d5a3]/60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-phone"
                  className="mb-2 block text-sm font-medium text-[#f4ead5]"
                >
                  Phone number
                </label>
                <div className="relative">
                  <Phone
                    aria-hidden="true"
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#e8d5a3]/45"
                  />
                  <input
                    id="profile-phone"
                    type="tel"
                    value={phone}
                    onChange={(event) =>
                      updateDraftField("phone", event.target.value)
                    }
                    placeholder="+1 (555) 000-0000"
                    className="h-12 w-full rounded-xl border border-[#e8d5a3]/20 bg-[#180f0b]/55 pl-11 pr-4 text-sm text-[#fffaf0] outline-none transition placeholder:text-[#e8d5a3]/35 focus:border-[#d4af37]/75 focus:bg-[#180f0b]/75 focus:ring-4 focus:ring-[#d4af37]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-address"
                  className="mb-2 block text-sm font-medium text-[#f4ead5]"
                >
                  Preferred delivery address
                </label>
                <div className="relative">
                  <MapPin
                    aria-hidden="true"
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#e8d5a3]/45"
                  />
                  <input
                    id="profile-address"
                    type="text"
                    value={address}
                    onChange={(event) =>
                      updateDraftField("address", event.target.value)
                    }
                    placeholder="Street, city, postal code"
                    className="h-12 w-full rounded-xl border border-[#e8d5a3]/20 bg-[#180f0b]/55 pl-11 pr-4 text-sm text-[#fffaf0] outline-none transition placeholder:text-[#e8d5a3]/35 focus:border-[#d4af37]/75 focus:bg-[#180f0b]/75 focus:ring-4 focus:ring-[#d4af37]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-bio"
                  className="mb-2 block text-sm font-medium text-[#f4ead5]"
                >
                  Collector note / timepiece preference
                </label>
                <textarea
                  id="profile-bio"
                  rows={3}
                  value={bio}
                  onChange={(event) =>
                    updateDraftField("bio", event.target.value)
                  }
                  placeholder="e.g., Chronograph enthusiast, automatic dress watches..."
                  className="w-full resize-none rounded-xl border border-[#e8d5a3]/20 bg-[#180f0b]/55 px-4 py-3 text-sm text-[#fffaf0] outline-none transition placeholder:text-[#e8d5a3]/35 focus:border-[#d4af37]/75 focus:bg-[#180f0b]/75 focus:ring-4 focus:ring-[#d4af37]/10"
                />
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="mt-5 rounded-xl border border-red-300/20 bg-red-950/30 px-4 py-3 text-sm text-red-200"
              >
                {formError}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/shop"
                className="text-sm text-[#e8d5a3] underline decoration-[#d4af37]/45 underline-offset-4 transition hover:text-white"
              >
                Browse Collection →
              </Link>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b88b25] via-[#e1c15f] to-[#c49a36] px-6 py-3 text-sm font-bold tracking-[0.12em] text-[#24160d] shadow-[0_10px_28px_rgba(212,175,55,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(212,175,55,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8d5a3] disabled:opacity-70"
              >
                <Check aria-hidden="true" size={16} />
                {isSaving ? "SAVING..." : "SAVE PROFILE"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
