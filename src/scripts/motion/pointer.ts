/**
 * Shared pointer helpers. Every per-frame update goes through gsap.quickTo
 * (never new tweens inside pointermove), per INST.md §6.
 */
import { gsap } from './gsap';

export const clamp = gsap.utils.clamp;

/** Cursor offset from an element's centre, normalised by half the viewport (−1…1). */
export function offsetFromCentre(el: Element, e: PointerEvent): { nx: number; ny: number } {
  const r = el.getBoundingClientRect();
  return {
    nx: clamp(-1, 1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)),
    ny: clamp(-1, 1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)),
  };
}

/** Run `fn(true/false)` as `el` enters/leaves the viewport. Returns a disconnect fn. */
export function whenVisible(el: Element, fn: (visible: boolean) => void): () => void {
  const io = new IntersectionObserver(([entry]) => fn(entry.isIntersecting));
  io.observe(el);
  return () => io.disconnect();
}
