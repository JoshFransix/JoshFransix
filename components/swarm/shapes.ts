/** Where each particle should be, measured from the top left of its element. */
export interface Cloud {
  count: number;
  target: Float32Array;
  size: Float32Array;
  /** One random number per particle, so each keeps its own character. */
  seed: Float32Array;
  /** Shuffled indexes, so particles cross over when a word changes. */
  order: Uint16Array;
}

export function createCloud(count: number): Cloud {
  const order = Uint16Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    count,
    target: new Float32Array(count * 3),
    size: new Float32Array(count),
    seed: Float32Array.from({ length: count }, Math.random),
    order,
  };
}

function place(cloud: Cloud, i: number, x: number, y: number, size: number) {
  cloud.target[i * 3] = x;
  cloud.target[i * 3 + 1] = y;
  cloud.target[i * 3 + 2] = 0;
  cloud.size[i] = size;
}

let pad: CanvasRenderingContext2D | null = null;
const scratch = () =>
  (pad ??= document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true })!);

export function measureText(text: string, font: string, spacing: number) {
  const context = scratch();
  context.font = font;
  context.letterSpacing = `${spacing}px`;
  return context.measureText(text);
}

interface TextShape {
  text: string;
  font: string;
  spacing: number;
  width: number;
  height: number;
  x: number;
  baseline: number;
  /** Width of the same text on the page, for browsers without letterSpacing. */
  pageWidth?: number;
}

const SCALE = 2;

const canSpaceLetters = () =>
  "letterSpacing" in CanvasRenderingContext2D.prototype;

/** Fills real letters with an even honeycomb of dots. */
export function textShape(cloud: Cloud, shape: TextShape) {
  const context = scratch();
  const { canvas } = context;
  canvas.width = Math.ceil(shape.width * SCALE);
  canvas.height = Math.ceil(shape.height * SCALE);
  context.scale(SCALE, SCALE);
  context.font = shape.font;
  context.letterSpacing = `${shape.spacing}px`;
  if (shape.pageWidth && !canSpaceLetters()) {
    context.scale(shape.pageWidth / context.measureText(shape.text).width, 1);
  }
  context.fillText(shape.text, shape.x, shape.baseline);

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const inside = (x: number, y: number) =>
    data[((y | 0) * canvas.width + (x | 0)) * 4 + 3] > 110;

  let area = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 110) area++;
  if (!area) return;

  const honeycomb = (gap: number) => {
    const dots: number[] = [];
    const rise = gap * 0.866;
    for (let y = rise / 2, row = 0; y < canvas.height; y += rise, row++) {
      for (let x = row % 2 ? gap / 2 : 0; x < canvas.width; x += gap) {
        if (inside(x, y)) dots.push(x / SCALE, y / SCALE);
      }
    }
    return dots;
  };

  // As tight as the number of particles allows.
  let gap = Math.sqrt(area / cloud.count / 0.866);
  let dots = honeycomb(gap);
  while (dots.length / 2 > cloud.count) dots = honeycomb((gap *= 1.02));

  const total = dots.length / 2;
  if (!total) return;
  const size = Math.max(1.3, (gap / SCALE) * 1.12);
  for (let i = 0; i < cloud.count; i++) {
    const dot = (i % total) * 2;
    place(cloud, cloud.order[i], dots[dot], dots[dot + 1], size);
  }
}

/** The outline of a card, walked clockwise from its top left corner. */
export function outlineShape(
  cloud: Cloud,
  width: number,
  height: number,
  radius: number,
) {
  const across = width - 2 * radius;
  const down = height - 2 * radius;
  const corner = (Math.PI * radius) / 2;
  const arc = (cx: number, cy: number, from: number, along: number) => {
    const angle = from + along / radius;
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
  };
  const { PI } = Math;
  const sides: [number, (along: number) => number[]][] = [
    [across, (s) => [radius + s, 0]],
    [corner, (s) => arc(width - radius, radius, -PI / 2, s)],
    [down, (s) => [width, radius + s]],
    [corner, (s) => arc(width - radius, height - radius, 0, s)],
    [across, (s) => [width - radius - s, height]],
    [corner, (s) => arc(radius, height - radius, PI / 2, s)],
    [down, (s) => [0, height - radius - s]],
    [corner, (s) => arc(radius, radius, PI, s)],
  ];
  const length = 2 * (across + down) + 4 * corner;

  let side = 0;
  let start = 0;
  for (let i = 0; i < cloud.count; i++) {
    const along = (i / cloud.count) * length;
    while (side < sides.length - 1 && along - start >= sides[side][0]) {
      start += sides[side++][0];
    }
    const [x, y] = sides[side][1](along - start);
    const stray = cloud.seed[i] ** 6 * (i % 2 ? 9 : -9);
    place(cloud, i, x + stray, y + stray * 0.7, 1.5 + cloud.seed[i] * 1.1);
  }
}

/** The line under a compact row. */
export function lineShape(cloud: Cloud, width: number, height: number) {
  const { count, seed, order } = cloud;
  for (let i = 0; i < count; i++) {
    const stray = seed[(i + 7) % count] ** 9 * 9;
    const x = (order[i] / count) * width;
    place(cloud, i, x, height + (seed[i] - 0.5) * 2 - stray, 1.5 + seed[i]);
  }
}

const GOLDEN_ANGLE = 2.399963;

/**
 * A turning globe. Pass the live positions once the globe has formed, and they
 * turn with it instead of trailing behind.
 */
export function globeShape(
  cloud: Cloud,
  width: number,
  height: number,
  time: number,
  position?: Float32Array,
) {
  const { count, target, size } = cloud;
  const radius = Math.min(width, height) * 0.46;
  const cos = Math.cos(time * 0.25);
  const sin = Math.sin(time * 0.25);

  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const x = Math.cos(i * GOLDEN_ANGLE) * ring;
    const z = Math.sin(i * GOLDEN_ANGLE) * ring;
    const land =
      Math.sin(x * 4 + 1) * Math.cos(y * 5) + Math.sin(z * 4 + y * 3) > 0.35;

    const turnedX = x * cos + z * sin;
    const turnedZ = z * cos - x * sin;
    const reach =
      radius * (1 + (land ? 0.035 : 0) + 0.02 * Math.sin(time + x * 5));
    const px = width / 2 + turnedX * reach;
    const py = height / 2 + (y * 0.95 + turnedZ * 0.3) * reach;

    const k = i * 3;
    if (position) {
      position[k] += px - target[k];
      position[k + 1] += py - target[k + 1];
    }
    target[k] = px;
    target[k + 1] = py;
    target[k + 2] = (turnedZ * 0.95 - y * 0.3) * 190;
    size[i] = land ? 2.7 : 1.3;
  }
}
