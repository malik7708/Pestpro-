"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle, Loader2, Plus, X } from "lucide-react";

const STORAGE_KEY = "ic-pestcontrol-service-popup-seen";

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

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const timer = window.setTimeout(() => {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      sessionStorage.setItem(STORAGE_KEY, "true");
      setOpen(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const openPopup = () => {
    sessionStorage.setItem(STORAGE_KEY, "true");
    setOpen(true);
  };

  const close = () => {
    sessionStorage.setItem(STORAGE_KEY, "true");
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

      setSuccess(true);
    } catch {
      setError("Connection error. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openPopup}
        className="fixed bottom-6 left-5 z-40 border border-[#2f6b4f] bg-[#2f6b4f] px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-[#235440] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f6b4f]"
      >
        Request a callback
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="service-request-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-6xl overflow-y-auto border-0 bg-white p-0 text-[#14243a] shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)]"
      >
        <div className="grid md:grid-cols-[44%_56%]">
          <aside className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-[#071b2c] px-8 py-10 text-white md:flex lg:px-11 lg:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-44 -right-36 h-[420px] w-[420px] rotate-45 border border-cyan-400/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-20 h-[300px] w-[300px] rotate-45 border border-cyan-400/10"
            />

            <div className="relative z-10">
              <Image
                src="/images/optimized/logo-img.webp"
                alt="Islamabad Pest Control"
                width={280}
                height={70}
                sizes="280px"
                className="h-auto w-full max-w-[280px]"
              />
            </div>

            <div className="relative z-10 my-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                Free inspection
              </p>
              <h3 className="max-w-sm text-3xl font-bold leading-tight tracking-tight lg:text-4xl">
                Better protection. Healthier spaces.
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
                Get reliable pest control for your home or business in Islamabad.
              </p>

              <ul className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm text-slate-200">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-cyan-400/50 text-cyan-300">
                      <Plus className="h-3.5 w-3.5" />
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

          <section className="relative bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-10">
            <button
              type="button"
              onClick={close}
              aria-label="Close service request form"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-[#14243a] text-[#14243a] transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13b9d1] sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            <Image
              src="/images/optimized/logo-img.webp"
              alt="Islamabad Pest Control"
              width={280}
              height={70}
              sizes="176px"
              className="mb-7 h-auto w-44 md:hidden"
            />

            <div className="mb-7 pr-12 sm:mb-8 sm:pr-0">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#08a9c2]">
                Free inspection
              </p>
              <h2 id="service-request-title" className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#14243a] sm:text-4xl lg:text-[34px]">
                Request a free inspection.
              </h2>
              <p className="mt-3 text-base leading-6 text-slate-500 sm:text-lg">
                Share your details and our team will call you back.
              </p>
            </div>

            {success ? (
              <div className="py-8 text-center" role="status">
                <CheckCircle className="mx-auto h-12 w-12 text-[#08a9c2]" />
                <h3 className="mt-4 text-xl font-bold text-[#14243a]">Request received!</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Thanks for contacting us. Our team will call you shortly.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-6 border border-[#14243a] bg-[#14243a] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#203a57]"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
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
                    className="h-[58px] w-full border border-[#d6e1ea] bg-[#fbfdff] px-4 text-[15px] text-[#14243a] outline-none transition placeholder:text-slate-500 focus:border-[#08a9c2] focus:ring-1 focus:ring-[#08a9c2] disabled:opacity-60"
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
                    className="h-[58px] w-full border border-[#d6e1ea] bg-[#fbfdff] px-4 text-[15px] text-[#14243a] outline-none transition placeholder:text-slate-500 focus:border-[#08a9c2] focus:ring-1 focus:ring-[#08a9c2] disabled:opacity-60"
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
                  className="h-[58px] w-full border border-[#d6e1ea] bg-[#fbfdff] px-4 text-[15px] text-[#14243a] outline-none transition placeholder:text-slate-500 focus:border-[#08a9c2] focus:ring-1 focus:ring-[#08a9c2] disabled:opacity-60"
                />

                <div className="flex h-[58px] border border-[#d6e1ea] bg-[#fbfdff] transition focus-within:border-[#08a9c2] focus-within:ring-1 focus-within:ring-[#08a9c2]">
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
                    pattern="[\d\s()+-]+"
                    disabled={loading}
                    placeholder="Phone number"
                    className="min-w-0 flex-1 border-0 bg-transparent px-4 text-[15px] text-[#14243a] outline-none placeholder:text-slate-500"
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
                  className="h-[58px] w-full border border-[#d6e1ea] bg-[#fbfdff] px-4 text-[15px] text-slate-500 outline-none transition focus:border-[#08a9c2] focus:ring-1 focus:ring-[#08a9c2] disabled:opacity-60"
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
                  className="flex h-[62px] w-full items-center justify-center gap-3 bg-[#14bfd7] px-5 text-[15px] font-semibold text-[#082236] transition hover:bg-[#08acc7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                  {loading ? "Sending request..." : "Request inspection"}
                  {!loading && <ArrowUpRight className="h-5 w-5" />}
                </button>
                <p className="pt-1 text-center text-xs text-slate-500">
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
