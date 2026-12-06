/**
 * Section heading reveal (INST.md §6.2). One pattern everywhere: GSAP
 * SplitText lines + mask, triggered once when 80% of the heading is in view.
 * Headings are hidden from JS only, so they're always visible without it.
 * Opacity only (never visibility), so screen readers can still find every
 * heading before it has been revealed.
 */
import { gsap, ScrollTrigger, SplitText } from './gsap';

const SELECTOR = '[data-reveal-heading]';

export function headingReveals(): void {
  gsap.utils.toArray<HTMLElement>(SELECTOR).forEach((heading) => {
    gsap.set(heading, { opacity: 0 });

    ScrollTrigger.create({
      trigger: heading,
      start: '80% bottom',
      once: true,
      onEnter: () => {
        const split = SplitText.create(heading, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
        gsap.set(heading, { opacity: 1 });
        gsap.from(split.lines, {
          yPercent: 100,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          onComplete: () => split.revert(),
        });
      },
    });
  });
}
