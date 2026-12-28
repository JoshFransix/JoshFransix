// The source modules tree-shake better than the prebuilt "three" bundle.
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  LinearSRGBColorSpace,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three/src/Three.js";
import { announceLive, onChange } from "./change";
import {
  createCloud,
  globeShape,
  lineShape,
  measureText,
  outlineShape,
  textShape,
} from "./shapes";

const DESKTOP_COUNT = 2600;
const PHONE_COUNT = 1300;
const CARD_RADIUS = 12;
const PUSH_RADIUS = 60;
const FOLLOW_SHARE = 0.02;
/** A still pointer lets its followers go home after this long. */
const FOLLOW_MS = 1500;
/** How long the swarm takes to travel to another element, and to change in place. */
const TRAVEL_MS = 1250;
const RESHAPE_MS = 1000;
/** Quicker when the visitor points at something, so it feels like an answer. */
const ANSWER_MS = 750;
/** Frames to keep drawing after the last visible movement. */
const SETTLE_FRAMES = 60;

const vertexShader = `
  attribute float size;
  uniform float density;
  varying float alpha;
  void main() {
    alpha = clamp(0.92 + position.z * 0.0035, 0.2, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, 0.0, 1.0);
    gl_PointSize = size * density * (1.0 + position.z * 0.0022);
  }
`;

const fragmentShader = `
  uniform vec3 color;
  varying float alpha;
  void main() {
    float edge = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(color, alpha * smoothstep(0.5, 0.32, edge));
  }
`;

const isProject = (el: HTMLElement) =>
  el.dataset.swarm === "card" || el.dataset.swarm === "row";

const smooth = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

const projectAt = (target: EventTarget | null) =>
  target instanceof Element
    ? target.closest<HTMLElement>('[data-swarm="card"], [data-swarm="row"]')
    : null;

/** Starts the swarm on a page canvas and returns a function that removes it. */
export function createSwarm(context: WebGL2RenderingContext) {
  const canvas = context.canvas as HTMLCanvasElement;
  const root = document.documentElement;
  const renderer = new WebGLRenderer({ canvas, context });
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  const count = window.innerWidth < 768 ? PHONE_COUNT : DESKTOP_COUNT;
  const followers = finePointer ? Math.round(count * FOLLOW_SHARE) : 0;
  const cloud = createCloud(count);
  const { target, size, seed } = cloud;
  const drawnSize = new Float32Array(count);
  const position = new Float32Array(count * 3);
  const velocity = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    position[i * 3] = Math.random() * window.innerWidth;
    position[i * 3 + 1] = Math.random() * window.innerHeight;
  }

  const geometry = new BufferGeometry();
  const positionAttribute = new BufferAttribute(position, 3);
  const sizeAttribute = new BufferAttribute(drawnSize, 1);
  positionAttribute.setUsage(DynamicDrawUsage);
  sizeAttribute.setUsage(DynamicDrawUsage);
  geometry.setAttribute("position", positionAttribute);
  geometry.setAttribute("size", sizeAttribute);

  const color = new Color();
  const material = new ShaderMaterial({
    transparent: true,
    depthTest: false,
    uniforms: { color: { value: color }, density: { value: 1 } },
    vertexShader,
    fragmentShader,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const scene = new Scene();
  scene.add(points);
  const camera = new OrthographicCamera(0, 1, 0, 1, -1000, 1000);

  let width = 0;
  let height = 0;
  let frame = 0;
  let framesLeft = 0;
  let lastFrame = 0;
  let lastScroll = window.scrollY;
  let shape = "";
  let shapeHost: HTMLElement | null = null;
  let changedAt = 0;
  let changeMs = TRAVEL_MS;
  let started = false;
  const word = document.querySelector('[data-swarm="word"]');
  const wordShown = !!word && getComputedStyle(word).opacity !== "0";
  let stops: HTMLElement[] = [];
  let projects: HTMLElement[] = [];
  let host: HTMLElement | null = null;
  let hovered: HTMLElement | null = null;
  let focused: HTMLElement | null = null;
  const pointer = { x: 0, y: 0, active: false, movedAt: 0 };

  const wake = () => {
    framesLeft = SETTLE_FRAMES;
    if (!frame && !document.hidden) {
      lastFrame = 0;
      frame = requestAnimationFrame(tick);
    }
  };

  const collect = () => {
    const all = [...document.querySelectorAll<HTMLElement>("[data-swarm]")];
    stops = all.filter((el) => !isProject(el));
    projects = all.filter(
      (el) => isProject(el) && !el.closest("details:not([open])"),
    );
    if (hovered && !hovered.isConnected) hovered = null;
    if (focused && !focused.isConnected) focused = null;
    if (host && !host.isConnected) host = null;
    wake();
  };

  const resize = () => {
    if (width === canvas.clientWidth && height === canvas.clientHeight) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(density);
    renderer.setSize(width, height, false);
    camera.right = width;
    camera.bottom = height;
    camera.updateProjectionMatrix();
    material.uniforms.density.value = density;
    // Resizing clears the canvas. The very first draw waits for its own frame.
    if (lastFrame) draw();
    wake();
  };

  const paint = () => {
    const accent = getComputedStyle(root).getPropertyValue("--accent").trim();
    // The shader writes straight to the screen, so skip three's conversion.
    color.setStyle(accent, LinearSRGBColorSpace);
    wake();
  };

  /** The element the swarm belongs to right now. */
  function chooseHost() {
    const held = hovered ?? focused;
    if (held) return held;

    const count = stops.find((el) => el.dataset.swarm === "count");
    const hello = stops.find((el) => el.dataset.swarm === "hello");
    const amongProjects =
      count &&
      hello &&
      count.getBoundingClientRect().bottom < 80 &&
      hello.getBoundingClientRect().top > height * 0.75;

    let nearest = host;
    let shortest = Infinity;
    for (const el of amongProjects ? projects : stops) {
      const box = el.getBoundingClientRect();
      const middle = box.top + box.height / 2;
      const distance =
        Math.abs(middle - height * 0.46) - (el === host ? 60 : 0);
      if (distance < shortest) {
        shortest = distance;
        nearest = el;
      }
    }
    return nearest;
  }

  function writeText(el: HTMLElement, text: string, box: DOMRect) {
    const style = getComputedStyle(el);

    if (el.dataset.swarm === "word") {
      const fontSize = parseFloat(style.fontSize);
      const font = `700 ${fontSize}px ${style.fontFamily}`;
      const spacing = parseFloat(style.letterSpacing) || 0;
      const metrics = measureText(text, font, spacing);
      textShape(cloud, {
        text,
        font,
        spacing,
        width: box.width + 4,
        height: box.height + fontSize * 0.2,
        x: 0,
        baseline:
          (box.height +
            metrics.fontBoundingBoxAscent -
            metrics.fontBoundingBoxDescent) /
          2,
        pageWidth: box.width,
      });
      return;
    }

    const onRight = el.dataset.swarm === "count";
    const fontAt = (px: number) => `700 ${px}px ${style.fontFamily}`;
    let fontSize = box.height * (onRight ? 1.05 : 0.9);
    let drawn = measureText(text, fontAt(fontSize), fontSize * -0.04).width;
    if (drawn > box.width) {
      fontSize *= box.width / drawn;
      drawn = box.width;
    }
    textShape(cloud, {
      text,
      font: fontAt(fontSize),
      spacing: fontSize * -0.04,
      width: box.width,
      height: box.height,
      x: onRight ? box.width - drawn : 0,
      baseline: box.height / 2 + fontSize * 0.36,
    });
  }

  /** Marks the start of a move, so the pull towards the new shape builds up slowly. */
  function beginChange(el: HTMLElement, now: number) {
    if (el === shapeHost) changeMs = RESHAPE_MS;
    else changeMs = el === (hovered ?? focused) ? ANSWER_MS : TRAVEL_MS;
    changedAt = now;
    shapeHost = el;
  }

  function takeShape(el: HTMLElement, box: DOMRect, now: number) {
    const kind = el.dataset.swarm;
    if (kind === "globe") {
      const formed = shape === "globe";
      if (!formed) beginChange(el, now);
      shape = "globe";
      globeShape(
        cloud,
        box.width,
        box.height,
        now / 1000,
        formed ? position : undefined,
      );
      return;
    }

    const text = el.dataset.text ?? "";
    const next = `${kind} ${text} ${Math.round(box.width)}x${Math.round(box.height)}`;
    if (next === shape && el === shapeHost) return;
    // A project that only grows or shrinks takes its outline along.
    if (el !== shapeHost || !isProject(el)) beginChange(el, now);
    shape = next;
    if (kind === "card") {
      outlineShape(cloud, box.width, box.height, CARD_RADIUS);
    } else if (kind === "row") {
      lineShape(cloud, box.width, box.height);
    } else {
      writeText(el, text, box);
    }
  }

  /** When the word is already on screen as text, its dots begin on the letters. */
  function startOnWord(box: DOMRect) {
    for (let p = 0; p < position.length; p += 3) {
      position[p] = box.left + target[p];
      position[p + 1] = box.top + target[p + 1];
      position[p + 2] = target[p + 2];
    }
    drawnSize.set(size);
  }

  /** Moves everything one step and says whether it is still worth drawing. */
  function step(delta: number, now: number) {
    host = chooseHost();
    if (!host) return false;

    const time = now / 1000;
    const box = host.getBoundingClientRect();
    const scrolled = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    takeShape(host, box, now);
    if (!started) {
      if (wordShown && host === word) startOnWord(box);
      changeMs = ANSWER_MS;
      started = true;
    }

    const age = (now - changedAt) / changeMs;
    const changing = age < 1;

    const following = pointer.active && now - pointer.movedAt < FOLLOW_MS;
    const damping = Math.pow(0.8, delta);
    let moving = 0;

    for (let i = 0; i < count; i++) {
      const p = i * 3;
      const v = i * 2;
      // Ride along with the page, a little late.
      position[p + 1] -= scrolled * (0.75 + seed[i] * 0.25);

      // Some leave early and some late, and all of them start and land gently.
      const gathered = changing ? smooth((age - seed[i] * 0.3) / 0.7) : 1;
      let pull = (0.035 + seed[i] * 0.05) * (0.015 + 0.985 * gathered ** 2.5);
      let toX = box.left + target[p];
      let toY = box.top + target[p + 1];
      if (following && i < followers) {
        const angle = time * (0.8 + seed[i]) + i * 2.4;
        const reach = 24 + seed[i] * 22;
        toX = pointer.x + Math.cos(angle) * reach;
        toY = pointer.y + Math.sin(angle) * reach;
        pull *= 0.55;
      }

      const dx = toX - position[p];
      const dy = toY - position[p + 1];
      const far = Math.abs(dx) + Math.abs(dy);
      if (far > 60) {
        const drift = Math.min(1, far / 400) * (2.2 - gathered) * delta;
        const phase = seed[i] * 2;
        velocity[v] +=
          Math.sin(position[p + 1] * 0.012 + time * 1.3 + phase) * drift;
        velocity[v + 1] +=
          Math.cos(position[p] * 0.012 - time * 1.1 + phase) * drift;
      }
      velocity[v] += dx * pull * delta;
      velocity[v + 1] += dy * pull * delta;

      if (pointer.active && i >= followers) {
        const awayX = position[p] - pointer.x;
        const awayY = position[p + 1] - pointer.y;
        const gap = Math.hypot(awayX, awayY);
        if (gap < PUSH_RADIUS && gap > 0.1) {
          const push = (1 - gap / PUSH_RADIUS) * 2.6 * delta;
          velocity[v] += (awayX / gap) * push;
          velocity[v + 1] += (awayY / gap) * push;
        }
      }

      velocity[v] *= damping;
      velocity[v + 1] *= damping;
      position[p] += velocity[v] * delta;
      position[p + 1] += velocity[v + 1] * delta;
      position[p + 2] += (target[p + 2] - position[p + 2]) * 0.1 * delta;
      drawnSize[i] += (size[i] - drawnSize[i]) * Math.min(1, 0.09 * delta);
      if (Math.abs(velocity[v]) + Math.abs(velocity[v + 1]) > 0.06) moving++;
    }

    const onScreen = box.bottom > -60 && box.top < height + 60;
    return onScreen && (shape === "globe" || changing || moving > count * 0.01);
  }

  function draw() {
    positionAttribute.needsUpdate = true;
    sizeAttribute.needsUpdate = true;
    renderer.render(scene, camera);
  }

  function tick(now: number) {
    frame = 0;
    if (document.hidden) return;
    const delta = lastFrame ? Math.min((now - lastFrame) / 16.67, 2.2) : 1;
    lastFrame = now;
    framesLeft = step(delta, now) ? SETTLE_FRAMES : framesLeft - 1;
    draw();
    if (framesLeft > 0) frame = requestAnimationFrame(tick);
  }

  const listeners = new AbortController();
  const { signal } = listeners;
  const passive = { passive: true, signal };

  if (finePointer) {
    window.addEventListener(
      "pointermove",
      (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
        pointer.movedAt = performance.now();
        hovered = projectAt(event.target);
        wake();
      },
      passive,
    );
    root.addEventListener(
      "pointerleave",
      () => {
        pointer.active = false;
        hovered = null;
        wake();
      },
      { signal },
    );
  }

  window.addEventListener(
    "scroll",
    () => {
      if (pointer.active) {
        hovered = projectAt(document.elementFromPoint(pointer.x, pointer.y));
      }
      wake();
    },
    passive,
  );
  document.addEventListener(
    "focusin",
    ({ target }) => {
      const visible =
        target instanceof Element && target.matches(":focus-visible");
      focused = visible ? projectAt(target) : null;
      wake();
    },
    { signal },
  );
  document.addEventListener(
    "focusout",
    () => {
      focused = null;
      wake();
    },
    { signal },
  );
  document.addEventListener("visibilitychange", wake, { signal });
  onChange(collect, signal);

  const themeWatcher = new MutationObserver(paint);
  themeWatcher.observe(root, { attributeFilter: ["class"] });
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", paint, { signal });

  // Watching the page too, because opening a panel moves what is below it.
  const sizeWatcher = new ResizeObserver(() => {
    resize();
    wake();
  });
  sizeWatcher.observe(canvas);
  sizeWatcher.observe(document.body);

  const destroy = () => {
    listeners.abort();
    themeWatcher.disconnect();
    sizeWatcher.disconnect();
    cancelAnimationFrame(frame);
    root.classList.remove("swarm-live");
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
  canvas.addEventListener("webglcontextlost", destroy, { signal });

  resize();
  paint();
  collect();
  root.classList.add("swarm-live");
  announceLive();
  return destroy;
}
