import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import contactBanner from "../assets/watch/casio/contactpic/contact-banner.jpg";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const inputClass =
  "mt-2 min-h-12 w-full rounded-xl border border-[var(--border-accent)]/20 bg-[var(--section-bg)] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--border-accent)] focus:ring-2 focus:ring-[var(--border-accent)]/15";

const contactDetails = [
  {
    label: "Email Us",
    value: "support@watchly.com",
    Icon: Mail,
    href: "mailto:support@watchly.com",
  },
  { label: "Call Us", value: "+855 XX XXX XXX", Icon: Phone },
  { label: "Our Location", value: "Phnom Penh, Cambodia", Icon: MapPin },
  {
    label: "Business Hours",
    value: "Monday – Saturday, 8:00 AM – 5:00 PM",
    Icon: Clock3,
  },
];

function ContactDetail({ label, value, Icon, href }) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-accent)]/25 bg-[var(--accent)]/[0.08] text-[var(--accent-text)]">
        <Icon aria-hidden="true" size={19} strokeWidth={1.7} />
      </span>
      <div className="min-w-0 pt-0.5">
        <h3 className="text-sm font-semibold text-white">{label}</h3>
        {href ? (
          <a
            href={href}
            className="mt-1 inline-block break-all text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-text)]"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">{value}</p>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  const { notify } = useToast();
  const formRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[name];
      return nextErrors;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject) {
      nextErrors.subject = "Please choose a subject.";
    }
    if (!form.message.trim()) {
      nextErrors.message = "Please enter a message.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = Object.keys(nextErrors)[0];
      formRef.current
        ?.querySelector(`[name="${firstInvalidField}"]`)
        ?.focus();
      return;
    }

    notify({
      type: "success",
      title: "Message ready",
      message:
        "Thank you for reaching out. This demo form does not send messages to a support inbox.",
    });
    setForm(initialForm);
  }

  const mapSearchUrl =
    "https://www.google.com/maps/search/?api=1&query=Phnom+Penh%2C+Cambodia";
  const mapEmbedUrl =
    "https://maps.google.com/maps?q=Phnom%20Penh%2C%20Cambodia&z=12&output=embed";

  return (
    <>
      <section
        id="contact-form"
        className="scroll-mt-24 bg-[var(--section-bg)] px-4 py-12 sm:px-6 md:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent-text)]">
              We&apos;re at your service
            </p>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Get in Touch
            </h2>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--border-accent)]/15 bg-[var(--card-bg)] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:p-8"
            >
              <div className="mb-7">
                <h3 className="font-display text-2xl font-semibold text-white">
                  Send Us a Message
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  Complete the form below and our team will be happy to help.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-[var(--text-secondary)]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className={`${inputClass} ${
                      errors.name ? "border-red-400 focus:border-red-400" : ""
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-2 text-sm text-red-300"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-[var(--text-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className={`${inputClass} ${
                      errors.email ? "border-red-400 focus:border-red-400" : ""
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-2 text-sm text-red-300"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="text-sm font-medium text-[var(--text-secondary)]"
                  >
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "contact-subject-error" : undefined
                    }
                    className={`${inputClass} ${
                      errors.subject
                        ? "border-red-400 focus:border-red-400"
                        : ""
                    }`}
                  >
                    <option value="">Choose a subject</option>
                    <option value="product">Product information</option>
                    <option value="order">Order enquiry</option>
                    <option value="service">After-sales service</option>
                    <option value="other">Something else</option>
                  </select>
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-2 text-sm text-red-300"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    value={form.message}
                    onChange={updateField}
                    placeholder="How can we help?"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={`${inputClass} min-h-32 resize-y ${
                      errors.message
                        ? "border-red-400 focus:border-red-400"
                        : ""
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-2 text-sm text-red-300"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--text-on-accent)] transition-colors hover:bg-[#E5BD75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-accent)] sm:w-auto sm:min-w-48"
              >
                Send Message
                <Send aria-hidden="true" size={16} />
              </button>
            </form>

            <aside className="rounded-2xl border border-[var(--border-accent)]/15 bg-[var(--card-bg)] p-5 sm:p-8">
              <div className="mb-7">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-text)]">
                  We&apos;re easy to reach
                </p>
                <h3 className="font-display text-2xl font-semibold text-white">
                  Contact Information
                </h3>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-6">
                {contactDetails.map((detail) => (
                  <ContactDetail key={detail.label} {...detail} />
                ))}
              </div>

              <div className="mt-7 overflow-hidden rounded-xl border border-white/10">
                <div className="flex items-center justify-between gap-3 bg-[var(--card-bg)] px-4 py-3">
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      Phnom Penh, Cambodia
                    </h4>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      General city map; exact shop address not provided
                    </p>
                  </div>
                  <a
                    href={mapSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open Phnom Penh in Google Maps"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-accent)]/40 text-[var(--accent-text)] transition-colors hover:bg-[var(--accent)]/10"
                  >
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </a>
                </div>
                <iframe
                  title="Map of Phnom Penh, Cambodia"
                  src={mapEmbedUrl}
                  className="h-52 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-[var(--section-bg)] px-4 pb-12 sm:px-6 md:pb-16">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-[var(--border-accent)]/25 bg-[var(--card-bg)] sm:grid-cols-2">
          <div className="relative min-h-56 sm:min-h-[300px]">
            <img
              src={contactBanner}
              alt="Two stainless steel luxury chronograph watches"
              className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[var(--image-overlay)]/45 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[var(--image-overlay)]/30"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)]">
              SHOP WITH CONFIDENCE • ALWAYS WITH WATCHLY
            </p>
            <h2 className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
              We&apos;re Here to Help You Find Your Perfect Timepiece.
            </h2>
            <Link
              to="/shop"
              className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[var(--border-accent)]/70 px-5 py-2 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--text-on-accent)]"
            >
              Explore WATCHLY
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
