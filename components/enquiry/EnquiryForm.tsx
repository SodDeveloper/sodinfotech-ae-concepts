"use client";

import { useState, type FormEvent } from "react";
import { brand } from "@/lib/content";
import {
  INTERESTS,
  isValidEmail,
  isValidPhone,
  submitLead,
  type LeadPage,
} from "@/lib/leads";

type Tone = "dark" | "sand" | "paper" | "dawn";

const tones: Record<
  Tone,
  {
    label: string;
    field: string;
    button: string;
    error: string;
    ok: string;
    hint: string;
  }
> = {
  dark: {
    label: "text-[12px] font-medium text-white/70",
    field:
      "w-full border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#00adef] focus:outline-none",
    button:
      "mt-2 inline-flex items-center justify-center border border-[#00adef] bg-[#00adef] px-5 py-3 font-clash text-lg text-[#041018] disabled:opacity-60",
    error: "border border-red-400/40 bg-red-950/50 p-3 text-sm text-red-200",
    ok: "border border-white/15 bg-white/5 p-6 text-center",
    hint: "text-sm text-white/55",
  },
  sand: {
    label: "text-[12px] font-medium text-[#e8c48a]",
    field:
      "w-full border border-[#c47b3a]/40 bg-[#140e09]/70 px-4 py-3 text-sm text-[#f8ecd8] placeholder:text-[#f3e6d0]/40 focus:border-[#e8c48a] focus:outline-none",
    button:
      "mt-2 inline-flex items-center justify-center border border-[#e8c48a] bg-[#e8c48a] px-5 py-3 font-news text-lg text-[#140e09] disabled:opacity-60",
    error: "border border-red-400/30 bg-red-950/40 p-3 text-sm text-red-200",
    ok: "border border-[#c47b3a]/30 bg-[#140e09]/50 p-6 text-center",
    hint: "text-sm text-[#f3e6d0]/70",
  },
  paper: {
    label: "text-[12px] font-medium text-neutral-600",
    field:
      "w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-[#161616] placeholder:text-neutral-400 focus:border-[#00adef] focus:outline-none",
    button:
      "mt-2 inline-flex items-center justify-center border border-[#161616] bg-[#161616] px-5 py-3 font-serif text-lg text-[#f4f1ea] disabled:opacity-60",
    error: "border border-red-200 bg-red-50 p-3 text-sm text-red-800",
    ok: "border border-neutral-300 bg-white p-6 text-center",
    hint: "text-sm text-neutral-600",
  },
  dawn: {
    label: "text-[12px] font-medium text-[#6b3414]",
    field:
      "w-full border border-[#8a5a32]/40 bg-[#f6ead8] px-4 py-3 text-sm text-[#1e140e] placeholder:text-[#2a1c12]/40 focus:border-[#8a4b1e] focus:outline-none",
    button:
      "mt-2 inline-flex items-center justify-center border border-[#6b3414] bg-[#6b3414] px-5 py-3 font-news text-lg text-[#f6ead8] disabled:opacity-60",
    error: "border border-red-300 bg-red-50 p-3 text-sm text-red-800",
    ok: "border border-[#8a5a32]/30 bg-[#f6ead8] p-6 text-center",
    hint: "text-sm text-[#2a1c12]/65",
  },
};

type Status = "idle" | "sending" | "ok" | "err";

export function EnquiryForm({
  tone,
  page,
}: {
  tone: Tone;
  page: LeadPage;
}) {
  const t = tones[tone];
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<
      string,
      string
    >;

    if (!data.name?.trim() || !data.email?.trim() || !data.phone?.trim()) {
      setStatus("err");
      setError("Please fill in your name, email and phone.");
      return;
    }
    if (!isValidEmail(data.email)) {
      setStatus("err");
      setError("Please enter a valid email address.");
      return;
    }
    if (!isValidPhone(data.phone)) {
      setStatus("err");
      setError("Please enter a valid phone number with country code.");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await submitLead(
        {
          name: data.name,
          company: data.company,
          email: data.email,
          phone: data.phone,
          country: data.country,
          interest: data.interest,
          message: data.message,
          website: data.website,
        },
        page,
      );
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("err");
      const cors =
        err instanceof TypeError
          ? " The browser could not reach the lead service from this origin."
          : "";
      setError(
        `Sorry, we could not send your message.${cors} Please try again later or email ${brand.email}.`,
      );
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className={t.ok} data-enquiry-status="ok">
        <p className="font-medium">Thank you, your message has been received.</p>
        <p className={`mt-2 ${t.hint}`}>
          Our team will get back to you within one working day. You can also
          use the SOD Support chat in the corner.
        </p>
      </div>
    );
  }

  return (
    <form
      id="enquiry"
      onSubmit={onSubmit}
      noValidate
      className="mt-8 grid gap-4 sm:grid-cols-2"
    >
      <div className="hidden" aria-hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label htmlFor={`${page.concept}-name`} className={t.label}>
          Name *
        </label>
        <input
          id={`${page.concept}-name`}
          name="name"
          autoComplete="name"
          required
          className={`mt-1.5 ${t.field}`}
        />
      </div>
      <div>
        <label htmlFor={`${page.concept}-company`} className={t.label}>
          Organisation
        </label>
        <input
          id={`${page.concept}-company`}
          name="company"
          autoComplete="organization"
          className={`mt-1.5 ${t.field}`}
        />
      </div>
      <div>
        <label htmlFor={`${page.concept}-email`} className={t.label}>
          Email *
        </label>
        <input
          id={`${page.concept}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          className={`mt-1.5 ${t.field}`}
        />
      </div>
      <div>
        <label htmlFor={`${page.concept}-phone`} className={t.label}>
          Phone *
        </label>
        <input
          id={`${page.concept}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          placeholder="+ country code"
          className={`mt-1.5 ${t.field}`}
        />
      </div>
      <div>
        <label htmlFor={`${page.concept}-country`} className={t.label}>
          Country
        </label>
        <input
          id={`${page.concept}-country`}
          name="country"
          autoComplete="country-name"
          className={`mt-1.5 ${t.field}`}
        />
      </div>
      <div>
        <label htmlFor={`${page.concept}-interest`} className={t.label}>
          Interested in
        </label>
        <select
          id={`${page.concept}-interest`}
          name="interest"
          defaultValue=""
          className={`mt-1.5 ${t.field}`}
        >
          <option value="">Choose one</option>
          {INTERESTS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${page.concept}-message`} className={t.label}>
          Message
        </label>
        <textarea
          id={`${page.concept}-message`}
          name="message"
          rows={4}
          placeholder="How can we help?"
          className={`mt-1.5 ${t.field}`}
        />
      </div>
      {status === "err" ? (
        <p role="alert" className={`sm:col-span-2 ${t.error}`}>
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={status === "sending"} className={t.button}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <p className={`self-center sm:col-span-1 ${t.hint}`}>
        Or use SOD Support chat — no phone numbers on this site.
      </p>
    </form>
  );
}
