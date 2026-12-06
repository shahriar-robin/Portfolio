/**
 * Magnetic buttons (INST.md §6.7): [data-magnetic] elements lean up to 6px
 * toward the cursor while it's over them, and spring back on leave.
 */
import { gsap } from './gsap';
import { clamp } from './pointer';

const MAX_PULL = 6;

export function magneticButtons(): () => void {
  const cleanups = gsap.utils.toArray<HTMLElement>('[data-magnetic]').map((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      xTo(clamp(-1, 1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * MAX_PULL);
      yTo(clamp(-1, 1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * MAX_PULL);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  });

  return () => cleanups.forEach((fn) => fn());
}
