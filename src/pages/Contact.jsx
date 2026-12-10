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
import contactHero from "../assets/watch/casio/contactpic/cc44b475a5d76650cc52b2a7cf317ec2.jpg";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const inputClass =
  "mt-2 min-h-12 w-full rounded-xl border border-[#C9A45C]/20 bg-[#24160f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#a99a83] focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/15";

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
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9A45C]/25 bg-[#C9A45C]/[0.08] text-[#E5BD75]">
        <Icon aria-hidden="true" size={19} strokeWidth={1.7} />
      </span>
      <div className="min-w-0 pt-0.5">
        <h3 className="text-sm font-semibold text-white">{label}</h3>
        {href ? (
          <a
            href={href}
            className="mt-1 inline-block break-all text-sm text-[#BDBDBD] transition-colors hover:text-[#E5BD75]"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-sm leading-6 text-[#BDBDBD]">{value}</p>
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
      <section className="relative isolate flex min-h-[360px] items-center overflow-hidden border-b border-[#C9A45C]/20 px-4 py-14 sm:px-6 md:min-h-[460px]">
        <img
          src={contactHero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_43%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#24160f]/95 via-[#24160f]/78 to-[#24160f]/30"
        />
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#E5BD75]">
              WATCHLY client care
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
              Contact <span className="text-[#C9A45C]">Us</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#E1E1E1] sm:text-lg">
              We&apos;re here to help. Feel free to reach out anytime, we&apos;d
              love to hear from you.
            </p>
            <a
              href="#contact-form"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C9A45C] px-6 py-2.5 text-sm font-semibold text-[#E5BD75] transition-all hover:bg-[#C9A45C] hover:text-[#24160f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5BD75]"
            >
              Let&apos;s Talk
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section
        id="contact-form"
        className="scroll-mt-24 bg-[#24160f] px-4 py-12 sm:px-6 md:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#C9A45C]">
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
              className="rounded-2xl border border-[#C9A45C]/15 bg-[#2b1b14] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:p-8"
            >
              <div className="mb-7">
                <h3 className="font-display text-2xl font-semibold text-white">
                  Send Us a Message
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#BDBDBD]">
                  Complete the form below and our team will be happy to help.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-[#E7E7E7]"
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
                    className="text-sm font-medium text-[#E7E7E7]"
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
                    className="text-sm font-medium text-[#E7E7E7]"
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
                    className="text-sm font-medium text-[#E7E7E7]"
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
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C9A45C] px-5 py-3 text-sm font-semibold text-[#24160f] transition-colors hover:bg-[#E5BD75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5BD75] sm:w-auto sm:min-w-48"
              >
                Send Message
                <Send aria-hidden="true" size={16} />
              </button>
            </form>

            <aside className="rounded-2xl border border-[#C9A45C]/15 bg-[#2b1b14] p-5 sm:p-8">
              <div className="mb-7">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A45C]">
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
                <div className="flex items-center justify-between gap-3 bg-[#111111] px-4 py-3">
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      Phnom Penh, Cambodia
                    </h4>
                    <p className="mt-1 text-xs text-[#BDBDBD]">
                      General city map; exact shop address not provided
                    </p>
                  </div>
                  <a
                    href={mapSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open Phnom Penh in Google Maps"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A45C]/40 text-[#E5BD75] transition-colors hover:bg-[#C9A45C]/10"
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

      <section className="bg-[#24160f] px-4 pb-12 sm:px-6 md:pb-16">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-[#C9A45C]/25 bg-[#2b1b14] sm:grid-cols-2">
          <div className="relative min-h-56 sm:min-h-[300px]">
            <img
              src={contactBanner}
              alt="Two stainless steel luxury chronograph watches"
              className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#24160f]/45 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#2b1b14]/30"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C]">
              SHOP WITH CONFIDENCE • ALWAYS WITH WATCHLY
            </p>
            <h2 className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
              We&apos;re Here to Help You Find Your Perfect Timepiece.
            </h2>
            <Link
              to="/shop"
              className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#C9A45C]/70 px-5 py-2 text-sm font-semibold text-[#E5BD75] transition-colors hover:bg-[#C9A45C] hover:text-[#24160f]"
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
