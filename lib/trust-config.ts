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
  phone: "",
  phoneHref: "",
  founderName: "",
  founderRole: "",
  founderPhoto: "",
  founderPhotoAlt: "",
  founderBio: "",
};

const filled = (v?: string) => typeof v === "string" && v.trim().length > 0;

/** Footer shows the details line only when one of these is set. */
export function trustHasFooterDetails(t: TrustConfig = TRUST) {
  return filled(t.abn) || filled(t.email) || filled(t.phone) || filled(t.founderName);
}

/** The home trust section shows only when there is something real to show. */
export function trustHasContent(t: TrustConfig = TRUST) {
  return trustHasFooterDetails(t) || (filled(t.founderPhoto) && filled(t.founderPhotoAlt));
}

export const trustFilled = filled;
