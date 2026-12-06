/**
 * Sticky nav hides on scroll down and shows on scroll up (INST.md §5.2).
 * Stays visible near the top, while it holds focus, or with the menu open.
 */
import { ScrollTrigger } from './gsap';

const HIDDEN = 'is-hidden';
const THRESHOLD = 8; // px of movement before reacting

export function navAutoHide(): () => void {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return () => {};

  const menu = document.getElementById('mobile-menu');
  let lastY = window.scrollY;

  // A sticky element's offsetTop moves while it's stuck, so measure where the
  // nav sits in the flow from whatever comes before it (the name marquee).
  const before = nav.previousElementSibling as HTMLElement | null;
  const hideAfter = () => (before ? before.offsetTop + before.offsetHeight : 0) + nav.offsetHeight;

  const trigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      if (Math.abs(y - lastY) < THRESHOLD) return;

      const pastTop = y > hideAfter();
      const busy = nav.contains(document.activeElement) || menu?.matches(':popover-open');
      nav.classList.toggle(HIDDEN, pastTop && y > lastY && !busy);
      lastY = y;
    },
  });

  const show = () => nav.classList.remove(HIDDEN);
  nav.addEventListener('focusin', show);

  return () => {
    trigger.kill();
    nav.removeEventListener('focusin', show);
    show();
  };
}
