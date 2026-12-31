/*
 * Services a visitor can pick on the contact form. CTAs link to /contact?service=<id> so the form opens with
 * that service selected. The label is sent as the "[Label]" prefix of the request text (app/api/lead-audit
 * stores it as before), so no API or database change is needed.
 */
export const CONTACT_SERVICES = [
  { id: "website-security-check", label: "Website Security Check" },
  { id: "email-protection", label: "Email Protection" },
  { id: "fix-retest", label: "Fix + Retest" },
  { id: "monthly-care", label: "Monthly Website Care" },
  { id: "penetration-test", label: "Penetration Test" },
] as const;

export type ContactServiceId = (typeof CONTACT_SERVICES)[number]["id"];

export const DEFAULT_CONTACT_SERVICE: ContactServiceId = "website-security-check";

export function contactHref(id: ContactServiceId): string {
  return `/contact?service=${id}`;
}

export function isContactService(v: string | null | undefined): v is ContactServiceId {
  return CONTACT_SERVICES.some((s) => s.id === v);
}

export function contactServiceLabel(id: ContactServiceId): string {
  return CONTACT_SERVICES.find((s) => s.id === id)?.label ?? CONTACT_SERVICES[0].label;
}
