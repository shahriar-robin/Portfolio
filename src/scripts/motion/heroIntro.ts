/**
 * Hero intro (INST.md §6.1): H1 splits into masked lines and chars that rise
 * in, then the paragraph, buttons and stats fade up. Whole intro < 1.6s.
 * The split is reverted afterwards so the DOM (and AT) get the plain heading.
 *
 * In the same timeline the photo does a one-time "subject lift": it opens as a
 * plain photo (cut-out clipped to a terracotta plate), a light sweeps up the
 * outline, then the subject unclips, gains its white sticker edge and springs
 * up to full size over the tint card. The end state equals the static CSS in
 * Hero.astro, which is also what no-JS and reduced-motion visitors see.
 */
import { gsap, SplitText } from './gsap';

/** Same curve as CSS linear(...): evenly spaced samples, linearly interpolated. */
function linearEase(points: readonly number[]): (t: number) => number {
  const last = points.length - 1;
  return (t) => {
    if (t <= 0) return points[0];
    if (t >= 1) return points[last];
    const x = t * last;
    const i = Math.floor(x);
    return points[i] + (points[i + 1] - points[i]) * (x - i);
  };
}

const SPRING = linearEase([
  0, 0.059, 0.194, 0.359, 0.524, 0.672, 0.793, 0.886, 0.952, 0.996, 1.022, 1.035, 1.038, 1.036, 1.031,
  1.025, 1.019, 1.013, 1.008, 1.005, 1.002, 1,
]);

// Keep the number of values identical on both ends so GSAP can interpolate.
const CLIP_PLATE = 'inset(22% 0% 0% 0% round 36px 36px 36px 36px)';
const CLIP_STICKER = 'inset(-40% 0% 0% 0% round 0px 0px 36px 36px)';

export function heroIntro(): void {
  const title = document.querySelector<HTMLElement>('[data-hero-title]');
  if (!title) return;
  const fades = gsap.utils.toArray<HTMLElement>('[data-hero-fade]');

  const split = SplitText.create(title, {
    type: 'lines,chars',
    mask: 'lines',
    linesClass: 'split-line',
  });

  const tl = gsap
    .timeline({ defaults: { ease: 'power3.out' }, onComplete: () => split.revert() })
    .from(split.chars, { yPercent: 100, opacity: 0, duration: 0.45, stagger: 0.02 }, 0)
    .from(fades, { y: 24, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.35');

  photoLift(tl);
}

function photoLift(tl: gsap.core.Timeline): void {
  const q = (name: string) => document.querySelector<HTMLElement>(`[data-hero-${name}]`);
  const plate = q('plate');
  const subject = q('subject');
  const lift = q('lift');
  const stroke = q('stroke');
  const glow = q('glow');
  const sweep = q('sweep');
  const badge = q('badge');
  if (!plate || !subject || !lift || !stroke || !glow || !sweep || !badge) return;

  // The sweep layer is scaled with the subject so the light stays on the outline.
  const lifted = [lift, glow];

  // 0s: plate state. fromTo renders its start values immediately, before the
  // motion-ready class drops the CSS plate state, so nothing flashes.
  tl.fromTo(plate, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: 'power1.inOut' }, 0.5)
    .fromTo(
      subject,
      { clipPath: CLIP_PLATE },
      { clipPath: CLIP_STICKER, duration: 0.5, ease: 'power2.inOut' },
      0.5,
    )
    .fromTo(stroke, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.inOut' }, 0.5)

    // 0.05–1.05s: light sweeps bottom to top along the outline, then fades.
    .fromTo(glow, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: 'none' }, 0.05)
    .fromTo(
      sweep,
      { backgroundPosition: '50% 0%' },
      { backgroundPosition: '50% 100%', duration: 1, ease: 'power1.inOut' },
      0.05,
    )
    .to(glow, { opacity: 0, duration: 0.3, ease: 'power1.in' }, 0.75)

    // 0.55–1.45s: spring the subject up to full size (bottom-anchored: no gap at the plate's foot).
    .fromTo(
      lifted,
      { scale: 0.94, transformOrigin: '50% 100%' },
      { scale: 1, duration: 0.9, ease: SPRING },
      0.55,
    )

    // ~1.0s: "Now building" badge pops in.
    .fromTo(
      badge,
      { opacity: 0, y: 16, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: SPRING },
      1.0,
    )

    // Hand the finished state back to the stylesheet.
    .call(
      () => {
        gsap.set([plate, subject, stroke, glow, sweep, badge, ...lifted], { clearProps: 'all' });
      },
      undefined,
      1.55,
    );
}
