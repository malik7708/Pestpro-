"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle, Loader2, Plus, X } from "lucide-react";
import { usePathname } from "next/navigation";

const SUBMITTED_KEY = "ic-pestcontrol-service-popup-submitted";

const services = [
  "Termite Control",
  "Rodent Control",
  "Cockroach Treatment",
  "Bed Bug Removal",
  "General Pest Control",
  "Mosquito Control",
  "Emergency Service",
  "Other",
];

const benefits = [
  "Termite and insect treatments",
  "Residential and commercial service",
  "Fast response across Islamabad",
];

export function ServiceRequestPopup() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let hasSubmitted = false;
    try {
      hasSubmitted = localStorage.getItem(SUBMITTED_KEY) === "true";
    } catch (storageError) {
      console.error("Unable to read the service request submission status.", storageError);
    }

    const shouldOfferPopup = pathname === "/" && !hasSubmitted;
    const timer = window.setTimeout(() => {
      setOpen(shouldOfferPopup);
    }, shouldOfferPopup ? 5000 : 0);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => {
    setOpen(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const enteredPhone = String(formData.get("phone") ?? "").trim();
    const localPhone = enteredPhone.replace(/^(?:\+?92[\s-]?|0)/, "");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          email: formData.get("email"),
          phone: `+92 ${localPhone}`,
          service: formData.get("service"),
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        const validationErrors =
          data.errors && typeof data.errors === "object"
            ? Object.values(data.errors).join(" ")
            : "";
        setError(
          validationErrors ||
            data.message ||
            data.error ||
            "We couldn't send your request. Please try again."
        );
        return;
      }

      try {
        localStorage.setItem(SUBMITTED_KEY, "true");
      } catch (storageError) {
        console.error("Unable to save the service request submission status.", storageError);
        setError(
          "Your request was received, but this browser may show the form again on your next visit."
        );
      }
      setSuccess(true);
    } catch {
      setError("Connection error. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <dialog
        ref={dialogRef}
        aria-labelledby="service-request-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-4xl overflow-y-auto border-0 bg-white p-0 text-[#14243a] shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)]"
      >
        <div className="grid md:grid-cols-[42%_58%]">
          <aside className="relative hidden min-h-[460px] flex-col justify-between overflow-hidden bg-brand-green-dark px-6 py-7 text-white md:flex lg:px-8 lg:py-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-44 -right-36 h-[360px] w-[360px] rotate-45 border border-brand-green-light/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-20 h-[260px] w-[260px] rotate-45 border border-brand-green-light/15"
            />

            <div className="relative z-10">
              <Image
                src="/images/optimized/logo-img.webp"
                alt="Islamabad Pest Control"
                width={280}
                height={70}
                sizes="240px"
                className="h-auto w-full max-w-[240px] rounded-lg"
              />
            </div>

            <div className="relative z-10 my-7">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-green-100">
                Free inspection
              </p>
              <h3 className="max-w-sm text-2xl font-bold leading-tight tracking-tight lg:text-3xl">
                Better protection. Healthier spaces.
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-5 text-slate-200">
                Get reliable pest control for your home or business in Islamabad.
              </p>

              <ul className="mt-6 space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm text-slate-100">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-brand-green-light/60 text-brand-green-100">
                      <Plus className="h-3 w-3" />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <p className="relative z-10 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
              Islamabad &amp; Rawalpindi
            </p>
          </aside>

          <section className="relative bg-white px-4 py-5 sm:px-7 sm:py-7 lg:px-8 lg:py-8">
            <button
              type="button"
              onClick={close}
              aria-label="Close service request form"
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-[#14243a] text-[#14243a] transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green sm:right-5 sm:top-5"
            >
              <X className="h-5 w-5" />
            </button>

            <Image
              src="/images/optimized/logo-img.webp"
              alt="Islamabad Pest Control"
              width={280}
              height={70}
              sizes="144px"
              className="mb-4 h-auto w-36 rounded-lg md:hidden"
            />

            <div className="mb-5 pr-10 sm:mb-6 sm:pr-0">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                Free inspection
              </p>
              <h2 id="service-request-title" className="mt-2 text-2xl font-bold leading-tight tracking-tight text-[#14243a] sm:text-3xl">
                Request a free inspection.
              </h2>
              <p className="mt-2 text-sm leading-5 text-slate-500 sm:text-base">
                Share your details and our team will call you back.
              </p>
            </div>

            {success ? (
              <div className="py-6 text-center" role="status">
                <CheckCircle className="mx-auto h-10 w-10 text-brand-green" />
                <h3 className="mt-3 text-xl font-bold text-[#14243a]">Request received!</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Thanks for contacting us. Our team will call you shortly.
                </p>
                {error && (
                  <p className="mt-2 text-sm text-amber-700" role="status">
                    {error}
                  </p>
                )}
                <button
                  type="button"
                  onClick={close}
                  className="mt-5 border border-brand-green bg-brand-green px-6 py-2.5 text-sm font-bold text-white transition hover:bg-brand-green-dark"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3">
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <label className="sr-only" htmlFor="service-request-first-name">
                    First name
                  </label>
                  <input
                    id="service-request-first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    minLength={2}
                    maxLength={80}
                    disabled={loading}
                    placeholder="First name"
                    className="h-12 w-full border border-[#d6e1ea] bg-[#fbfdff] px-3 text-sm text-[#14243a] outline-none transition placeholder:text-slate-500 focus:border-brand-green focus:ring-1 focus:ring-brand-green disabled:opacity-60 sm:px-4 sm:text-[15px]"
                  />
                  <label className="sr-only" htmlFor="service-request-last-name">
                    Last name
                  </label>
                  <input
                    id="service-request-last-name"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    minLength={2}
                    maxLength={80}
                    disabled={loading}
                    placeholder="Last name"
                    className="h-12 w-full border border-[#d6e1ea] bg-[#fbfdff] px-3 text-sm text-[#14243a] outline-none transition placeholder:text-slate-500 focus:border-brand-green focus:ring-1 focus:ring-brand-green disabled:opacity-60 sm:px-4 sm:text-[15px]"
                  />
                </div>

                <label className="sr-only" htmlFor="service-request-email">
                  Email address
                </label>
                <input
                  id="service-request-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  disabled={loading}
                  placeholder="Email"
                  className="h-12 w-full border border-[#d6e1ea] bg-[#fbfdff] px-3 text-sm text-[#14243a] outline-none transition placeholder:text-slate-500 focus:border-brand-green focus:ring-1 focus:ring-brand-green disabled:opacity-60 sm:px-4 sm:text-[15px]"
                />

                <div className="flex h-12 border border-[#d6e1ea] bg-[#fbfdff] transition focus-within:border-brand-green focus-within:ring-1 focus-within:ring-brand-green">
                  <span className="flex shrink-0 items-center gap-2 border-r border-[#d6e1ea] bg-[#f3f7fa] px-3 text-sm text-[#14243a] sm:px-4">
                    <svg aria-hidden="true" viewBox="0 0 24 16" className="h-4 w-6">
                      <rect width="24" height="16" fill="#01411c" />
                      <rect width="5" height="16" fill="#fff" />
                      <circle cx="14" cy="8" r="4.3" fill="#fff" />
                      <circle cx="15.4" cy="7.2" r="3.5" fill="#01411c" />
                      <path d="m18 3.2.6 1.6h1.7L19 5.9l.5 1.7L18 6.5l-1.5 1.1.5-1.7-1.3-1.1h1.7z" fill="#fff" />
                    </svg>
                    <span>+92</span>
                  </span>
                  <label className="sr-only" htmlFor="service-request-phone">
                    Phone number
                  </label>
                  <input
                    id="service-request-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    minLength={7}
                    maxLength={15}
                    pattern={"(?:[0-9]|\\s|\\(|\\)|\\+|-)+"}
                    disabled={loading}
                    placeholder="Phone number"
                    className="min-w-0 flex-1 border-0 bg-transparent px-3 text-sm text-[#14243a] outline-none placeholder:text-slate-500 sm:px-4 sm:text-[15px]"
                  />
                </div>

                <label className="sr-only" htmlFor="service-request-service">
                  Service needed
                </label>
                <select
                  id="service-request-service"
                  name="service"
                  required
                  defaultValue=""
                  disabled={loading}
                  className="h-12 w-full border border-[#d6e1ea] bg-[#fbfdff] px-3 text-sm text-slate-500 outline-none transition focus:border-brand-green focus:ring-1 focus:ring-brand-green disabled:opacity-60 sm:px-4 sm:text-[15px]"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>

                {error && (
                  <p className="text-sm text-red-600" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-12 w-full items-center justify-center gap-3 bg-brand-green px-5 text-sm font-semibold text-white transition hover:bg-brand-green-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green disabled:cursor-not-allowed disabled:opacity-60 sm:text-[15px]"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                  {loading ? "Sending request..." : "Request inspection"}
                  {!loading && <ArrowUpRight className="h-5 w-5" />}
                </button>
                <p className="pt-0.5 text-center text-xs text-slate-500">
                  We&apos;ll only use your details to respond to your request.
                </p>
              </form>
            )}
          </section>
        </div>
      </dialog>
    </>
  );
}
