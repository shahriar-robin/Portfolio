/**
 * Contact physics finale (INST.md §6.6).
 *
 * - Matter.js is loaded with dynamic import() only when the contact section
 *   is within one viewport, so it never counts against the initial JS budget.
 * - Icons are DOM elements; each frame copies body position/angle into a
 *   transform. The engine pauses while the section is off-screen.
 * - The headline and email row are static obstacles with a sloped "roof", so
 *   icons bounce or slide off and can never rest on or cover them. The icon
 *   layer also sits below the content in z-order.
 * - Dragging uses pointer events on the icons themselves (a spring constraint
 *   to the pointer); release keeps the velocity, so icons can be tossed.
 *   The layer ignores the pointer elsewhere, so scrolling is never blocked.
 *
 * Only started in the motion-OK branch; reduced motion keeps the static pile.
 */
import type * as MatterTypes from 'matter-js';

type Matter = typeof MatterTypes;
type Body = MatterTypes.Body;

const STEP = 1000 / 60;
const DROP_GAP_MS = 110;
const MAX_SPEED = 38;
const OBSTACLE_PAD = 10;

export function contactPhysics(): () => void {
  const section = document.querySelector<HTMLElement>('[data-physics]');
  const layer = section?.querySelector<HTMLElement>('[data-physics-layer]');
  if (!section || !layer) return () => {};

  let destroyed = false;
  let stop: (() => void) | null = null;

  const loader = new IntersectionObserver(
    async ([entry]) => {
      if (!entry.isIntersecting) return;
      loader.disconnect();
      const mod = await import('matter-js');
      if (destroyed) return;
      const M = ((mod as unknown as { default?: Matter }).default ?? mod) as Matter;
      stop = run(M, section, layer);
    },
    { rootMargin: '100% 0px' }, // "within 1 viewport"
  );
  loader.observe(section);

  return () => {
    destroyed = true;
    loader.disconnect();
    stop?.();
  };
}

function run(M: Matter, section: HTMLElement, layer: HTMLElement): () => void {
  const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = M;

  const icons = Array.from(layer.querySelectorAll<HTMLElement>('[data-physics-icon]')).filter(
    (el) => getComputedStyle(el).display !== 'none',
  );
  layer.classList.add('is-physics');

  const engine = Engine.create({ enableSleeping: true });
  const world = engine.world;
  const bodies = new Map<HTMLElement, Body>();
  let statics: Body[] = [];
  let width = 0;
  let height = 0;
  let size = icons[0]?.offsetWidth || 56;

  // ---------- Geometry ----------
  const local = (r: DOMRect) => {
    const s = section.getBoundingClientRect();
    return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
  };

  const obstacleRects = () =>
    Array.from(section.querySelectorAll<HTMLElement>('[data-physics-obstacle]')).map((el) =>
      local(el.getBoundingClientRect()),
    );

  function buildStatics(): void {
    Composite.remove(world, statics);
    width = section.clientWidth;
    height = section.clientHeight;
    size = icons[0]?.offsetWidth || size;
    const t = 400; // thick walls so fast icons can't tunnel through

    statics = [
      Bodies.rectangle(width / 2, height + t / 2, width + t * 2, t, { isStatic: true }), // floor
      Bodies.rectangle(-t / 2, 0, t, height * 4, { isStatic: true }), // left wall (extends above)
      Bodies.rectangle(width + t / 2, 0, t, height * 4, { isStatic: true }), // right wall
    ];

    for (const r of obstacleRects()) {
      const p = OBSTACLE_PAD;
      const left = r.x - p;
      const right = r.x + r.w + p;
      const top = r.y - p;
      statics.push(
        Bodies.rectangle(r.x + r.w / 2, r.y + r.h / 2, r.w + p * 2, r.h + p * 2, { isStatic: true, friction: 0.05 }),
      );
      // Sloped roof: icons slide off instead of resting on the text box.
      const roof = Math.min(Math.max(r.w * 0.14, 24), 110);
      statics.push(
        Bodies.fromVertices(
          r.x + r.w / 2,
          top - roof / 3, // triangle centroid
          [[{ x: left, y: top }, { x: r.x + r.w / 2, y: top - roof }, { x: right, y: top }]],
          { isStatic: true, friction: 0 },
        ),
      );
    }
    Composite.add(world, statics);

    // Keep any live icon inside the new bounds.
    for (const body of bodies.values()) {
      const x = Math.min(Math.max(body.position.x, size / 2), width - size / 2);
      if (x !== body.position.x) Body.setPosition(body, { x, y: body.position.y });
    }
  }

  /** Where icons enter: above the section in a column clear of every obstacle
   *  (desktop), or just below the lowest obstacle when none exists (mobile). */
  function spawnPoint(i: number): { x: number; y: number } {
    const rects = obstacleRects();
    const margin = size + OBSTACLE_PAD; // well clear, so nothing lands on a corner
    const blocked = rects.map((r) => [r.x - margin, r.x + r.w + margin] as const);
    const free: Array<[number, number]> = [];
    let cursor = size / 2;
    for (const [a, b] of [...blocked].sort((p, q) => p[0] - q[0])) {
      if (a > cursor) free.push([cursor, a]);
      cursor = Math.max(cursor, b);
    }
    if (width - size / 2 > cursor) free.push([cursor, width - size / 2]);
    const usable = free.filter(([a, b]) => b - a >= size);

    const jitter = (a: number, b: number) => a + Math.random() * (b - a);
    if (usable.length) {
      const [a, b] = usable[i % usable.length];
      return { x: jitter(a, b), y: -size * 1.5 };
    }
    const floorTop = Math.max(0, ...rects.map((r) => r.y + r.h + OBSTACLE_PAD));
    return { x: jitter(size / 2, width - size / 2), y: floorTop + size };
  }

  function makeBody(el: HTMLElement, i: number): Body {
    const { x, y } = spawnPoint(i);
    const body = Bodies.rectangle(x, y, size, size, {
      chamfer: { radius: size * 0.22 },
      restitution: 0.35,
      friction: 0.3,
      frictionAir: 0.012,
      density: 0.002,
      angle: (Math.random() - 0.5) * 0.8,
    });
    Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);
    bodies.set(el, body);
    return body;
  }

  /**
   * Anything that comes to rest higher than the bottom of the content (e.g.
   * balanced on a corner, or tossed onto the headline's roof) gets a gentle
   * push outwards so it always ends up on the floor.
   */
  function unperch(): void {
    const rects = obstacleRects();
    if (!rects.length) return;
    const contentBottom = Math.max(...rects.map((r) => r.y + r.h + OBSTACLE_PAD));
    for (const body of bodies.values()) {
      if (drag?.body === body) continue;
      const resting = body.isSleeping || Math.hypot(body.velocity.x, body.velocity.y) < 0.2;
      if (!resting || body.position.y > contentBottom) continue;
      const near = rects.find((r) => body.position.x > r.x - size && body.position.x < r.x + r.w + size);
      if (!near) continue;
      Sleeping.set(body, false);
      const dir = body.position.x < near.x + near.w / 2 ? -1 : 1;
      Body.setVelocity(body, { x: dir * 3, y: -1 });
    }
  }

  // ---------- Rendering loop ----------
  let raf = 0;
  let frames = 0;
  let last = 0;
  let acc = 0;
  let visible = false;

  function render(): void {
    for (const [el, body] of bodies) {
      // Respawn anything that escaped (e.g. tossed through a corner).
      if (body.position.y > height + size * 3 || body.position.x < -size * 2 || body.position.x > width + size * 2) {
        const p = spawnPoint(0);
        Body.setPosition(body, p);
        Body.setVelocity(body, { x: 0, y: 0 });
      }
      const speed = Math.hypot(body.velocity.x, body.velocity.y);
      if (speed > MAX_SPEED) {
        Body.setVelocity(body, { x: (body.velocity.x / speed) * MAX_SPEED, y: (body.velocity.y / speed) * MAX_SPEED });
      }
      el.style.transform = `translate3d(${body.position.x - size / 2}px, ${body.position.y - size / 2}px, 0) rotate(${body.angle}rad)`;
    }
  }

  function frame(t: number): void {
    raf = requestAnimationFrame(frame);
    acc += Math.min(t - (last || t), 100);
    last = t;
    while (acc >= STEP) {
      Engine.update(engine, STEP);
      acc -= STEP;
    }
    if (++frames % 30 === 0) unperch();
    render();
  }

  const play = () => {
    if (raf) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  // ---------- Drop when the section enters ----------
  const timers: number[] = [];
  let dropped = false;
  function drop(): void {
    if (dropped) return;
    dropped = true;
    icons.forEach((el, i) => {
      timers.push(
        window.setTimeout(() => {
          Composite.add(world, makeBody(el, i));
          el.classList.add('is-live');
        }, i * DROP_GAP_MS),
      );
    });
  }

  const watcher = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        drop();
        play();
      } else {
        pause();
      }
    },
    { threshold: 0.15 },
  );

  // ---------- Drag & toss ----------
  let drag: { el: HTMLElement; body: Body; constraint: MatterTypes.Constraint; id: number } | null = null;
  const pointerLocal = (e: PointerEvent) => {
    const s = section.getBoundingClientRect();
    return { x: e.clientX - s.left, y: e.clientY - s.top };
  };

  function onDown(e: PointerEvent): void {
    const el = e.currentTarget as HTMLElement;
    const body = bodies.get(el);
    if (!body || drag) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    const p = pointerLocal(e);
    const constraint = Constraint.create({
      pointA: p,
      bodyB: body,
      pointB: { x: p.x - body.position.x, y: p.y - body.position.y },
      stiffness: 0.2,
      damping: 0.1,
      length: 0,
    });
    Composite.add(world, constraint);
    Sleeping.set(body, false);
    el.classList.add('is-grabbed');
    drag = { el, body, constraint, id: e.pointerId };
  }

  function onMove(e: PointerEvent): void {
    if (!drag || e.pointerId !== drag.id) return;
    drag.constraint.pointA = pointerLocal(e);
  }

  function onUp(e: PointerEvent): void {
    if (!drag || e.pointerId !== drag.id) return;
    Composite.remove(world, drag.constraint);
    drag.el.classList.remove('is-grabbed');
    drag = null;
  }

  for (const el of icons) {
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
  }

  // ---------- Start ----------
  buildStatics();
  const resizer = new ResizeObserver(() => buildStatics());
  resizer.observe(section);
  watcher.observe(section);

  return () => {
    pause();
    timers.forEach(clearTimeout);
    watcher.disconnect();
    resizer.disconnect();
    for (const el of icons) {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.classList.remove('is-live', 'is-grabbed');
      el.style.transform = '';
    }
    layer.classList.remove('is-physics');
    Composite.clear(world, false);
    Engine.clear(engine);
  };
}
