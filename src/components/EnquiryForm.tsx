"use client";

import { FormEvent, useState } from "react";
import {
  CustomerRole,
  EnquiryErrors,
  EnquiryFormData,
  INITIAL_ENQUIRY,
  validateEnquiry,
} from "@/lib/enquiry";

const ROLE_OPTIONS: Array<{ value: CustomerRole; label: string; hint: string }> = [
  { value: "farmer", label: "Farmer", hint: "Crops, fish, poultry, dairy" },
  {
    value: "business",
    label: "Business owner",
    hint: "Restaurant, hotel, market, processor",
  },
  {
    value: "health",
    label: "Health related",
    hint: "Pharmacy, hospital, lab, blood bank",
  },
  { value: "other", label: "Other", hint: "Florist, bakery, cold-chain need" },
];

const FARMER_CROPS = [
  "Fruits",
  "Vegetables",
  "Fish",
  "Poultry",
  "Dairy",
  "Other",
];

const FARMER_NEEDS = [
  "Store in a company cold room",
  "Transport with a cooling van",
  "Build a cold room on the farm",
  "Other",
];

const BUSINESS_TYPES = [
  "Restaurant",
  "Hotel",
  "Supermarket",
  "Caterer",
  "Food processor",
  "Wholesaler or market trader",
  "Other",
];

const BUSINESS_NEEDS = [
  "Storage quota",
  "Cooling van delivery",
  "Build a cold room",
  "Build a cooling van",
  "Buy produce in bulk",
  "Other",
];

const HEALTH_TYPES = [
  "Pharmacy or distributor",
  "Hospital or clinic",
  "Laboratory",
  "Blood bank",
  "Pharmaceutical company",
  "Other",
];

const HEALTH_GOODS = [
  "Medicines",
  "Vaccines",
  "Blood or blood products",
  "Lab samples",
  "Other",
];

const HEALTH_NEEDS = [
  "Temperature-controlled storage",
  "Cooling van transport",
  "Custom medical cold room",
  "Other",
];

export function EnquiryForm() {
  const [formData, setFormData] = useState<EnquiryFormData>(INITIAL_ENQUIRY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<{
    referenceId: string;
    message: string;
    whatsappUrl?: string;
  } | null>(null);

  function setRole(role: CustomerRole) {
    setFormData((prev) => ({
      ...prev,
      role,
      needs: [],
    }));
    setErrors({});
  }

  function updateField<K extends keyof EnquiryFormData>(
    key: K,
    value: EnquiryFormData[K]
  ) {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function toggleArray(
    key: "crops" | "healthGoods" | "needs",
    value: string
  ) {
    setFormData((prev) => {
      const current = prev[key];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError("");

    const validation = validateEnquiry(formData);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        message: string;
        whatsappUrl?: string;
        errors?: EnquiryErrors;
      };

      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        setSubmitError(json.message || "Could not submit your enquiry.");
        return;
      }

      setSuccess({
        referenceId: json.referenceId ?? "",
        message: json.message,
        whatsappUrl: json.whatsappUrl,
      });
    } catch {
      setSubmitError("Network error while sending. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "min-h-[48px] w-full rounded-xl border border-ink/20 bg-warm px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-shadow focus:border-ink focus:outline-none focus:ring-2 focus:ring-leaf/50";

  const pillClass = (selected: boolean) =>
    `flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
      selected
        ? "border-ink bg-leaf/90 font-semibold text-ink shadow-sm"
        : "border-ink/15 bg-mint/35 text-ink hover:border-ink/30 hover:bg-mint/70"
    }`;

  const renderCheck = (selected: boolean) => (
    <span
      aria-hidden="true"
      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[11px] font-bold transition-colors ${
        selected
          ? "border-ink bg-ink text-warm"
          : "border-ink/30 bg-warm text-transparent"
      }`}
    >
      ✓
    </span>
  );

  if (success) {
    return (
      <div className="rounded-3xl border border-ink/15 bg-mint p-8 text-center sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
          Enquiry Received · {success.referenceId}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
          {success.message}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted sm:text-base">
          Prefer to chat right away? Tap below to continue with our team on
          WhatsApp with your enquiry details pre-filled.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {success.whatsappUrl && (
            <a
              href={success.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-leaf px-6 font-semibold text-ink sm:w-auto"
            >
              Continue on WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setFormData(INITIAL_ENQUIRY);
            }}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-ink/25 bg-warm px-6 font-medium text-ink sm:w-auto"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-ink/15 bg-mint/85 p-4 shadow-xl backdrop-blur-md sm:p-8"
    >
      {/* Form Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-ink/10 bg-warm/90 px-4 py-3 text-xs font-semibold text-ink">
        <span className="flex items-center gap-1.5">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-leaf text-[11px] font-bold text-ink">
            1
          </span>
          Who you are
        </span>
        <span className="text-muted" aria-hidden="true">
          →
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-leaf text-[11px] font-bold text-ink">
            2
          </span>
          Your needs
        </span>
        <span className="text-muted" aria-hidden="true">
          →
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-leaf text-[11px] font-bold text-ink">
            3
          </span>
          Contact &amp; WhatsApp
        </span>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Website</label>
        <input
          id="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.companyWebsite}
          onChange={(e) => updateField("companyWebsite", e.target.value)}
        />
      </div>

      {/* Step 1: I am a... */}
      <div className="rounded-2xl border border-ink/10 bg-warm p-5 shadow-sm sm:p-6">
        <span className="mb-3 block font-serif text-xl font-bold text-ink">
          Step 1: I am a...
        </span>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {ROLE_OPTIONS.map((opt) => {
            const active = formData.role === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setRole(opt.value)}
                className={`flex min-h-[60px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                  active
                    ? "border-ink bg-leaf/90 text-ink shadow-sm ring-2 ring-ink/10"
                    : "border-ink/15 bg-mint/30 text-ink hover:border-ink/30 hover:bg-mint/70"
                }`}
              >
                <div>
                  <span className="block font-semibold">{opt.label}</span>
                  <span className="text-xs text-ink/75">{opt.hint}</span>
                </div>
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                    active
                      ? "border-ink bg-ink text-warm"
                      : "border-ink/25 bg-warm text-transparent"
                  }`}
                >
                  ✓
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Adaptive fields */}
      <div className="space-y-5 rounded-2xl border border-ink/10 bg-warm p-5 shadow-sm sm:p-6">
        <span className="block font-serif text-xl font-bold text-ink">
          Step 2: Tell us what you need
        </span>

        {formData.role === "farmer" && (
          <>
            <div>
              <label htmlFor="farmName" className="mb-1.5 block text-sm font-semibold">
                Farm name (optional)
              </label>
              <input
                id="farmName"
                type="text"
                placeholder="e.g. Green Valley Farms"
                value={formData.farmName}
                onChange={(e) => updateField("farmName", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <span className="mb-1.5 block text-sm font-semibold">
                Crops or products
              </span>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {FARMER_CROPS.map((crop) => {
                  const selected = formData.crops.includes(crop);
                  return (
                    <label key={crop} className={pillClass(selected)}>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleArray("crops", crop)}
                        className="sr-only"
                      />
                      {renderCheck(selected)}
                      <span>{crop}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-sm font-semibold">
                What do you need?
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {FARMER_NEEDS.map((need) => {
                  const selected = formData.needs.includes(need);
                  return (
                    <label key={need} className={pillClass(selected)}>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleArray("needs", need)}
                        className="sr-only"
                      />
                      {renderCheck(selected)}
                      <span>{need}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {formData.role === "business" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="businessName"
                  className="mb-1.5 block text-sm font-semibold"
                >
                  Business name *
                </label>
                <input
                  id="businessName"
                  type="text"
                  placeholder="Your business name"
                  value={formData.businessName}
                  onChange={(e) => updateField("businessName", e.target.value)}
                  className={inputClass}
                />
                {errors.businessName && (
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {errors.businessName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="businessType"
                  className="mb-1.5 block text-sm font-semibold"
                >
                  Type of business
                </label>
                <select
                  id="businessType"
                  value={formData.businessType}
                  onChange={(e) => updateField("businessType", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select business type</option>
                  {BUSINESS_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="goodsDescription"
                className="mb-1.5 block text-sm font-semibold"
              >
                Goods to store or move
              </label>
              <input
                id="goodsDescription"
                type="text"
                placeholder="e.g. Fresh tomatoes, frozen fish, dairy"
                value={formData.goodsDescription}
                onChange={(e) => updateField("goodsDescription", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <span className="mb-1.5 block text-sm font-semibold">
                What do you need?
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BUSINESS_NEEDS.map((need) => {
                  const selected = formData.needs.includes(need);
                  return (
                    <label key={need} className={pillClass(selected)}>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleArray("needs", need)}
                        className="sr-only"
                      />
                      {renderCheck(selected)}
                      <span>{need}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {formData.role === "health" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="organisationName"
                  className="mb-1.5 block text-sm font-semibold"
                >
                  Organisation name *
                </label>
                <input
                  id="organisationName"
                  type="text"
                  placeholder="Hospital, pharmacy, or lab name"
                  value={formData.organisationName}
                  onChange={(e) =>
                    updateField("organisationName", e.target.value)
                  }
                  className={inputClass}
                />
                {errors.organisationName && (
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {errors.organisationName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="healthType"
                  className="mb-1.5 block text-sm font-semibold"
                >
                  Organisation type
                </label>
                <select
                  id="healthType"
                  value={formData.healthType}
                  onChange={(e) => updateField("healthType", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select type</option>
                  {HEALTH_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-sm font-semibold">
                Goods to store or move
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {HEALTH_GOODS.map((item) => {
                  const selected = formData.healthGoods.includes(item);
                  return (
                    <label key={item} className={pillClass(selected)}>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleArray("healthGoods", item)}
                        className="sr-only"
                      />
                      {renderCheck(selected)}
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="temperatureRange"
                className="mb-1.5 block text-sm font-semibold"
              >
                Required temperature range
              </label>
              <input
                id="temperatureRange"
                type="text"
                placeholder="e.g. 2 to 8 °C"
                value={formData.temperatureRange}
                onChange={(e) => updateField("temperatureRange", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <span className="mb-1.5 block text-sm font-semibold">
                What do you need?
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {HEALTH_NEEDS.map((need) => {
                  const selected = formData.needs.includes(need);
                  return (
                    <label key={need} className={pillClass(selected)}>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleArray("needs", need)}
                        className="sr-only"
                      />
                      {renderCheck(selected)}
                      <span>{need}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {formData.role === "other" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="otherBusinessName"
                  className="mb-1.5 block text-sm font-semibold"
                >
                  Business name
                </label>
                <input
                  id="otherBusinessName"
                  type="text"
                  placeholder="Business or project name"
                  value={formData.businessName}
                  onChange={(e) => updateField("businessName", e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="otherTemp"
                  className="mb-1.5 block text-sm font-semibold"
                >
                  Required temperature
                </label>
                <input
                  id="otherTemp"
                  type="text"
                  placeholder="e.g. 0 to 4 °C or -18 °C"
                  value={formData.temperatureRange}
                  onChange={(e) =>
                    updateField("temperatureRange", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="otherGoods"
                className="mb-1.5 block text-sm font-semibold"
              >
                Goods to store or move
              </label>
              <input
                id="otherGoods"
                type="text"
                placeholder="e.g. Flowers, pastry dough, peanut butter"
                value={formData.goodsDescription}
                onChange={(e) => updateField("goodsDescription", e.target.value)}
                className={inputClass}
              />
            </div>
          </>
        )}

        {/* Shared quantity & location */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="quantityAndFrequency"
              className="mb-1.5 block text-sm font-semibold"
            >
              Estimated quantity &amp; how often
            </label>
            <input
              id="quantityAndFrequency"
              type="text"
              placeholder="e.g. 20 crates weekly"
              value={formData.quantityAndFrequency}
              onChange={(e) =>
                updateField("quantityAndFrequency", e.target.value)
              }
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="location"
              className="mb-1.5 block text-sm font-semibold"
            >
              Location / state *
            </label>
            <input
              id="location"
              type="text"
              required
              placeholder="e.g. Abeokuta, Ogun State"
              value={formData.location}
              onChange={(e) => updateField("location", e.target.value)}
              className={inputClass}
            />
            {errors.location && (
              <p className="mt-1 text-sm font-semibold text-ink">
                {errors.location}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Step 3: Contact fields */}
      <div className="space-y-4 rounded-2xl border border-ink/10 bg-warm p-5 shadow-sm sm:p-6">
        <span className="block font-serif text-xl font-bold text-ink">
          Step 3: Your contact details
        </span>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-sm font-semibold"
            >
              Name *
            </label>
            <input
              id="fullName"
              type="text"
              required
              placeholder="Your full name"
              value={formData.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              className={inputClass}
            />
            {errors.fullName && (
              <p className="mt-1 text-sm font-semibold text-ink">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">
              Phone (WhatsApp) *
            </label>
            <input
              id="phone"
              type="tel"
              required
              placeholder="0801 234 5678"
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className={inputClass}
            />
            {errors.phone && (
              <p className="mt-1 text-sm font-semibold text-ink">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
              Email (optional)
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
            Optional message
          </label>
          <textarea
            id="message"
            rows={3}
            placeholder="Any timing, route, or sizing details"
            value={formData.message}
            onChange={(e) => updateField("message", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {submitError && (
        <p
          role="alert"
          className="rounded-xl border border-ink/20 bg-warm px-4 py-3 text-sm font-semibold text-ink"
        >
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-leaf px-6 text-base font-semibold text-ink shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:pointer-events-none disabled:opacity-60"
      >
        <span>{isSubmitting ? "Sending enquiry..." : "Request a Quote"}</span>
        {!isSubmitting && <span aria-hidden="true">→</span>}
      </button>
    </form>
  );
}
