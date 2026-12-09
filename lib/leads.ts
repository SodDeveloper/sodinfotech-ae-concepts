/**
 * Website-lead endpoint used by SOD's other static Next.js sites
 * (sodeduplus.com, sodraqam.com). No secret — the Laravel app on
 * erp.sodraqam.com accepts a public JSON POST and creates the Odoo CRM lead.
 */
export const LEAD_ENDPOINT = "https://erp.sodraqam.com/api/website-lead";

export const LEAD_META = {
  product: "sodinfotech",
  tag: "SOD Infotech UAE",
  source: "Website - sodinfotech.ae",
  locale: "en",
} as const;

export const INTERESTS = [
  "SOD Raqam",
  "Expert Medico",
  "SOD EduPlus",
  "Odoo in the UAE",
  "Custom software",
  "General enquiry",
] as const;

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/;
const PHONE_RE = /^\+?[0-9][0-9 ()\-]{6,19}$/;

export function isValidEmail(value: string) {
  return EMAIL_RE.test(value.trim());
}

export function isValidPhone(value: string) {
  return PHONE_RE.test(value.trim());
}

export type LeadFormValues = {
  name: string;
  company?: string;
  email: string;
  phone: string;
  country?: string;
  interest?: string;
  message?: string;
  /** Honeypot. Must stay empty. */
  website?: string;
};

export type LeadPage = {
  concept: string;
  path: string;
};

export function buildLeadPayload(values: LeadFormValues, page: LeadPage) {
  const interestLabel = values.interest?.trim() || "General enquiry";
  const interest = `${LEAD_META.tag}: ${interestLabel}`;
  const message =
    `[${LEAD_META.tag} · ${LEAD_META.source} · ${page.concept} ${page.path}]\n${values.message?.trim() || ""}`.trim();

  return {
    name: values.name.trim(),
    company: values.company?.trim() ?? "",
    email: values.email.trim(),
    phone: values.phone.trim(),
    country: values.country?.trim() ?? "",
    interest,
    message,
    website: values.website ?? "",
    product: LEAD_META.product,
    tag: LEAD_META.tag,
    source: LEAD_META.source,
    locale: LEAD_META.locale,
    concept: page.concept,
    page: page.path,
  };
}

export async function submitLead(values: LeadFormValues, page: LeadPage) {
  const payload = buildLeadPayload(values, page);
  const res = await fetch(LEAD_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return res;
}
