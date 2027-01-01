/*
 * Trust details for the home page and the footer. EVERY value starts empty on purpose:
 * Cytron has not supplied them yet, and nothing here may be guessed or invented.
 * While a field is empty nothing for it renders anywhere on the public site; the home
 * trust section stays hidden until at least one field below is filled in.
 *
 * To publish a detail, put the real value between the quotes. That is the only edit needed.
 *   abn           e.g. the 11-digit ABN exactly as registered
 *   email         a real inbox that is monitored
 *   phone         display text; phoneHref (optional) is the dialable form, e.g. "+61..."
 *   founderName   full name as the founder wants it shown
 *   founderRole   optional job title
 *   founderPhoto  path under /public (e.g. "/team/founder.webp"); needs founderPhotoAlt
 *   founderBio    one or two plain sentences, written or approved by the founder
 */
export type TrustConfig = {
  abn: string;
  email: string;
  phone: string;
  phoneHref?: string;
  founderName: string;
  founderRole: string;
  founderPhoto: string;
  founderPhotoAlt: string;
  founderBio: string;
};

export const TRUST: TrustConfig = {
  abn: "",
  email: "",
  // Confirmed in the 16 December 2026 site brief (cytron-alteracoes-site-completo-deepseek.md).
  phone: "0451 776 284",
  phoneHref: "+61451776284",
  // Approved by the owner on 31 Dec 2026: first name and role, no photo, no certifications.
  founderName: "Thiago",
  founderRole: "Founder",
  founderPhoto: "",
  founderPhotoAlt: "",
  founderBio: "Thiago runs every check and reviews every report before you get it. Questions go straight to the person who did the work, in person on the Gold Coast or online.",
};

const filled = (v?: string) => typeof v === "string" && v.trim().length > 0;

/** Footer shows the details line only when one of these is set. */
export function trustHasFooterDetails(t: TrustConfig = TRUST) {
  return filled(t.abn) || filled(t.email) || filled(t.phone) || filled(t.founderName);
}

/** The human-proof section shows only when a real person can be shown (name or approved photo).
 *  Business details (ABN, email, phone) appear in the footer once confirmed. */
export function trustHasContent(t: TrustConfig = TRUST) {
  return filled(t.founderName) || (filled(t.founderPhoto) && filled(t.founderPhotoAlt));
}

export const trustFilled = filled;
