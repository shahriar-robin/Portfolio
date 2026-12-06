/**
 * Lenis smooth scroll, driven by the GSAP ticker and synced with
 * ScrollTrigger (INST.md §6.7). Only started in the motion-OK branch.
 * Same-page anchor links scroll through Lenis. Lenis honours the CSS
 * `scroll-padding-top` on <html> (base.css), which clears the sticky nav.
 */
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let instance: Lenis | null = null;

/** The running Lenis instance, or null under reduced motion. */
export const getLenis = (): Lenis | null => instance;

function onAnchorClick(event: MouseEvent): void {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
  if (!link || !instance) return;

  const url = new URL(link.href, location.href);
  if (url.pathname !== location.pathname || !url.hash) return;

  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;

  event.preventDefault();
  instance.scrollTo(target);
  history.pushState(null, '', url.hash);

  // Move keyboard focus to the target without a second jump.
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

export function initLenis(): () => void {
  instance = new Lenis({ lerp: 0.1, autoRaf: false });

  instance.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => instance?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  document.addEventListener('click', onAnchorClick);

  // Freeze the page behind the full-screen mobile menu.
  const menu = document.getElementById('mobile-menu');
  const onMenuToggle = (event: Event) =>
    (event as ToggleEvent).newState === 'open' ? instance?.stop() : instance?.start();
  menu?.addEventListener('toggle', onMenuToggle);

  return () => {
    document.removeEventListener('click', onAnchorClick);
    menu?.removeEventListener('toggle', onMenuToggle);
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    instance?.destroy();
    instance = null;
  };
}
