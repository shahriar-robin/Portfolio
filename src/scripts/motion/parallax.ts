/**
 * Project grid parallax (INST.md §6.5), desktop + fine pointer only.
 * Each card gets a random speed factor (0.95–1.05):
 * - Scroll: the <li> drifts up to ±24px across its pass through the viewport,
 *   direction and amount set by the factor (scrubbed).
 * - Mouse: the inner wrapper drifts opposite the cursor, 0.4 × factor, max ±10px.
 * Hover lift lives in ProjectCard's CSS, on a third element.
 */
import { gsap } from './gsap';
import { clamp, whenVisible } from './pointer';

const MAX_SCROLL = 24;
const MAX_MOUSE = 10;
const MOUSE_GAIN = 0.4;

export function projectParallax(): () => void {
  const section = document.getElementById('work');
  const items = gsap.utils.toArray<HTMLElement>('[data-parallax]');
  if (!section || !items.length) return () => {};

  const cards = items.map((item) => {
    const factor = gsap.utils.random(0.95, 1.05, 0.01);
    const drift = ((factor - 1) / 0.05) * MAX_SCROLL; // −24…24

    const tween = gsap.fromTo(
      item,
      { y: drift },
      {
        y: -drift,
        ease: 'none',
        scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );

    const float = item.querySelector<HTMLElement>('[data-float]') ?? item;
    return {
      factor,
      tween,
      float,
      xTo: gsap.quickTo(float, 'x', { duration: 0.6, ease: 'power3.out' }),
      yTo: gsap.quickTo(float, 'y', { duration: 0.6, ease: 'power3.out' }),
    };
  });

  let visible = false;
  const stopWatching = whenVisible(section, (v) => (visible = v));

  const onMove = (e: PointerEvent) => {
    if (!visible || e.pointerType !== 'mouse') return;
    // Cursor distance from viewport centre in px, pushed the opposite way.
    const dx = e.clientX - window.innerWidth / 2;
    const dy = e.clientY - window.innerHeight / 2;
    for (const c of cards) {
      const gain = MOUSE_GAIN * c.factor * 0.05;
      c.xTo(clamp(-MAX_MOUSE, MAX_MOUSE, -dx * gain));
      c.yTo(clamp(-MAX_MOUSE, MAX_MOUSE, -dy * gain));
    }
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  return () => {
    window.removeEventListener('pointermove', onMove);
    stopWatching();
    for (const c of cards) {
      c.tween.scrollTrigger?.kill();
      c.tween.kill();
      gsap.set([c.float], { x: 0, y: 0 });
    }
    gsap.set(items, { y: 0 });
  };
}
