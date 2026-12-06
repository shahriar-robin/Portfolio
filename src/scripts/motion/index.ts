/**
 * Motion entry point (Phase 2). Everything runs inside gsap.matchMedia() so
 * reduced-motion users get no Lenis, no reveals and no nav hiding, and the
 * setup reverts cleanly if the OS setting changes mid-visit.
 *
 * Contract with the inline <head> script in Base.astro:
 *  - `js-motion` on <html> means "motion is allowed and JS is running".
 *  - We add `motion-ready` once initial states are set; CSS only hides hero
 *    content while `js-motion` is present without `motion-ready`, and the
 *    inline script drops `js-motion` after a timeout if we never get here.
 */
import { gsap, ScrollTrigger, MOTION_OK } from './gsap';
import { initLenis } from './lenis';
import { heroIntro } from './heroIntro';
import { headingReveals } from './headingReveal';
import { navAutoHide } from './navAutoHide';

const root = document.documentElement;
const FONT_WAIT_MS = 1000;

// Split text only after webfonts load so line breaks are final.
const fontsReady = Promise.race([
  document.fonts.ready,
  new Promise((resolve) => setTimeout(resolve, FONT_WAIT_MS)),
]);

gsap.matchMedia().add(MOTION_OK, (context) => {
  const destroyLenis = initLenis();
  const destroyNav = navAutoHide();

  fontsReady.then(() => {
    // context.add() records these tweens/triggers so matchMedia can revert them.
    context.add(() => {
      heroIntro();
      headingReveals();
      root.classList.add('motion-ready');
      ScrollTrigger.refresh();
    });
  });

  return () => {
    destroyLenis();
    destroyNav();
    root.classList.remove('js-motion', 'motion-ready');
  };
});
