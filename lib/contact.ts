/*
 * Public contact details, in one place, for the legal pages, the contact page and the footer.
 *
 * TODO(owner): cytronai.com is the domain Cytron sends email from (Resend), but on 30 Dec 2026 it had no MX
 * record, so mail to CONTACT_EMAIL may not arrive (security-reports finding 3). Set up a mailbox (ideally
 * hello@cytron.com.au, on the same domain as the website), test it from an outside account, then change
 * CONTACT_EMAIL here and drop CONTACT_EMAIL_NOTE. Do not publish an address that has not been tested.
 */
export const CONTACT_EMAIL = "hello@cytronai.com";

/** Why the email domain differs from the website domain. Remove once the address is on cytron.com.au. */
export const CONTACT_EMAIL_NOTE = "cytronai.com is Cytron's email domain.";

/** A route that works even if email does not: the contact form on this site. */
export const CONTACT_FORM_PATH = "/contact";

/*
 * Legal name shown on the Terms and Privacy Policy.
 * TODO(owner): confirm the legal entity and its ABN before wide paid promotion. Do not publish the owner's
 * personal (labour) ABN as Cytron's ABN, and do not write "Pty Ltd" unless a company is registered.
 */
export const LEGAL_NAME = "Cytron";
