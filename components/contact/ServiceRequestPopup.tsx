"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle, Loader2, X } from "lucide-react";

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

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          phone: formData.get("phone"),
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
        className="fixed bottom-6 left-5 z-40 rounded-full bg-[#2f6b4f] px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-[#235440] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f6b4f]"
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
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-[#e2ebe5] bg-white p-0 text-[#1e3328] shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-start justify-between gap-4 bg-[#2f6b4f] px-6 py-5 text-white sm:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">
              Islamabad PestControl
            </p>
            <h2 id="service-request-title" className="mt-1 text-2xl font-bold">
              Request a free inspection
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Share your details and our team will call you back.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close service request form"
            className="rounded-full p-2 text-white/80 transition hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {success ? (
            <div className="py-5 text-center" role="status">
              <CheckCircle className="mx-auto h-12 w-12 text-[#2f6b4f]" />
              <h3 className="mt-4 text-xl font-bold">Request received!</h3>
              <p className="mt-2 text-sm text-slate-600">
                Thanks for contacting us. Our team will call you shortly.
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-6 rounded-xl bg-[#2f6b4f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#235440]"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-[#3d5a4a]">
                  First name
                  <input
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    minLength={2}
                    maxLength={80}
                    autoFocus
                    disabled={loading}
                    placeholder="First name"
                    className="mt-1.5 w-full rounded-lg border border-[#d6e1dc] bg-[#fbfdfc] px-4 py-3 font-normal text-[#1e3328] outline-none transition placeholder:text-slate-400 focus:border-[#2f6b4f] focus:ring-2 focus:ring-[#2f6b4f]/15 disabled:opacity-60"
                  />
                </label>
                <label className="block text-sm font-semibold text-[#3d5a4a]">
                  Last name
                  <input
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    minLength={2}
                    maxLength={80}
                    disabled={loading}
                    placeholder="Last name"
                    className="mt-1.5 w-full rounded-lg border border-[#d6e1dc] bg-[#fbfdfc] px-4 py-3 font-normal text-[#1e3328] outline-none transition placeholder:text-slate-400 focus:border-[#2f6b4f] focus:ring-2 focus:ring-[#2f6b4f]/15 disabled:opacity-60"
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold text-[#3d5a4a]">
                Phone number
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  minLength={7}
                  maxLength={15}
                  pattern="[\d\s+()-]+"
                  disabled={loading}
                  placeholder="+92 300 0000000"
                  className="mt-1.5 w-full rounded-lg border border-[#d6e1dc] bg-[#fbfdfc] px-4 py-3 font-normal text-[#1e3328] outline-none transition placeholder:text-slate-400 focus:border-[#2f6b4f] focus:ring-2 focus:ring-[#2f6b4f]/15 disabled:opacity-60"
                />
              </label>

              <label className="block text-sm font-semibold text-[#3d5a4a]">
                Service needed
                <select
                  name="service"
                  required
                  defaultValue=""
                  disabled={loading}
                  className="mt-1.5 w-full rounded-lg border border-[#d6e1dc] bg-[#fbfdfc] px-4 py-3 font-normal text-[#1e3328] outline-none transition focus:border-[#2f6b4f] focus:ring-2 focus:ring-[#2f6b4f]/15 disabled:opacity-60"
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
              </label>

              {error && (
                <p className="text-sm text-red-600" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2f6b4f] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#235440] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {loading ? "Sending request..." : "Submit request"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
