/** Scroll an element into view, tucked just below the sticky site header. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector("header");
  const offset = (header ? header.getBoundingClientRect().height : 64) + 8;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
  window.scrollTo({ top, behavior: "auto" });
}
