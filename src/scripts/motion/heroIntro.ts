/**
 * Hero intro (INST.md §6.1): H1 splits into masked lines and chars that rise
 * in, then the paragraph, buttons and stats fade up. Whole intro < 1.6s.
 * The split is reverted afterwards so the DOM (and AT) get the plain heading.
 */
import { gsap, SplitText } from './gsap';

export function heroIntro(): void {
  const title = document.querySelector<HTMLElement>('[data-hero-title]');
  if (!title) return;
  const fades = gsap.utils.toArray<HTMLElement>('[data-hero-fade]');

  const split = SplitText.create(title, {
    type: 'lines,chars',
    mask: 'lines',
    linesClass: 'split-line',
  });

  gsap
    .timeline({ defaults: { ease: 'power3.out' }, onComplete: () => split.revert() })
    .from(split.chars, { yPercent: 100, opacity: 0, duration: 0.45, stagger: 0.02 })
    .from(fades, { y: 24, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.35');
}
