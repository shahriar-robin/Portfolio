/**
 * Custom cursor (INST.md §6.7), fine pointers only. Follows the mouse through
 * quickTo on --x / --y (0.2s) and switches to the "View" disc over elements
 * marked [data-cursor-view].
 */
import { gsap } from './gsap';

export function customCursor(): () => void {
  const cursor = document.querySelector<HTMLElement>('[data-cursor]');
  if (!cursor) return () => {};

  const root = document.documentElement;
  const xTo = gsap.quickTo(cursor, '--x', { duration: 0.2, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, '--y', { duration: 0.2, ease: 'power3.out' });
  let placed = false;

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (!placed) {
      // Jump to the first position instead of sliding in from the corner.
      gsap.set(cursor, { '--x': e.clientX, '--y': e.clientY });
      placed = true;
    }
    xTo(e.clientX);
    yTo(e.clientY);
    cursor.classList.add('is-active');
  };
  const onOver = (e: PointerEvent) => {
    const overCard = !!(e.target as Element | null)?.closest('[data-cursor-view]');
    cursor.classList.toggle('is-view', overCard);
  };
  const onLeave = () => cursor.classList.remove('is-active', 'is-view');

  root.classList.add('has-cursor');
  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerover', onOver, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);

  return () => {
    root.classList.remove('has-cursor');
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerover', onOver);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    onLeave();
  };
}
