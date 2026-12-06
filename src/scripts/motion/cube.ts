/**
 * Stats cube (INST.md §6.3).
 * - Scroll: progress of the cube through the viewport maps to --rotY 0 → −270
 *   so all four faces are seen.
 * - Mouse: ±8° tilt. Cursor left/right → rotateY, up/down → rotateX; the face
 *   turns toward the cursor. Mouse updates are skipped while off-screen.
 * Both feed the same quickTo setters (0.4s, power3.out), so they combine.
 */
import { gsap, ScrollTrigger } from './gsap';
import { offsetFromCentre, whenVisible } from './pointer';

const TURN = -270;
const MAX_TILT = 8;

export function statsCube(): () => void {
  const scene = document.querySelector<HTMLElement>('[data-cube]');
  const cube = scene?.querySelector<HTMLElement>('[data-cube-body]');
  if (!scene || !cube) return () => {};

  gsap.set(cube, { '--rotX': 0, '--rotY': 0 });
  const rotXTo = gsap.quickTo(cube, '--rotX', { duration: 0.4, ease: 'power3.out' });
  const rotYTo = gsap.quickTo(cube, '--rotY', { duration: 0.4, ease: 'power3.out' });

  let scrollAngle = 0;
  let tiltX = 0;
  let tiltY = 0;
  let visible = false;
  const apply = () => {
    rotXTo(tiltX);
    rotYTo(scrollAngle + tiltY);
  };

  const trigger = ScrollTrigger.create({
    trigger: scene,
    start: 'bottom bottom',
    end: 'top 20%', // finish the turn while the cube is still clear of the nav
    onUpdate: (self) => {
      scrollAngle = self.progress * TURN;
      apply();
    },
  });

  const stopWatching = whenVisible(scene, (isVisible) => {
    visible = isVisible;
    if (!visible) {
      tiltX = tiltY = 0;
      apply();
    }
  });

  const onMove = (e: PointerEvent) => {
    if (!visible || e.pointerType !== 'mouse') return;
    const { nx, ny } = offsetFromCentre(scene, e);
    tiltY = nx * MAX_TILT; // horizontal → rotateY (positive turns the face right)
    tiltX = -ny * MAX_TILT; // vertical → rotateX (positive turns the face up)
    apply();
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  return () => {
    window.removeEventListener('pointermove', onMove);
    stopWatching();
    trigger.kill();
    gsap.set(cube, { '--rotX': 0, '--rotY': 0 });
  };
}
