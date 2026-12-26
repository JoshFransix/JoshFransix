const MOVE_MS = 550;
const LEAVE_MS = 220;
const ENTER_MS = 420;
const ENTER_DELAY_MS = 120;
const MOVE_EASING = "cubic-bezier(0.65, 0, 0.35, 1)";

const LEAVING = "data-leaving";

/**
 * Runs an update that adds or removes projects in a list, then glides the ones
 * that stay to their new places. The update must be synchronous.
 */
export function reflow(list: HTMLElement, update: () => void) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }

  const findItems = () => [
    ...list.querySelectorAll<HTMLElement>(
      `:is(.project-card, .project-row):not([${LEAVING}])`,
    ),
  ];
  const inView = ({ top, bottom }: DOMRect) =>
    top < window.innerHeight && bottom > 0;

  // Measured mid-flight too, so a quick second click carries on from there.
  const start = list.getBoundingClientRect();
  const before = new Map(
    findItems().map((item) => [item, item.getBoundingClientRect()]),
  );
  list.querySelectorAll(`[${LEAVING}]`).forEach((item) => item.remove());

  update();

  const items = findItems();
  for (const el of [list, ...items]) {
    for (const animation of el.getAnimations()) {
      if (animation.id === "reflow") animation.cancel();
    }
  }
  const end = list.getBoundingClientRect();
  const after = items.map((item) => item.getBoundingClientRect());

  list.animate(
    [{ height: `${start.height}px` }, { height: `${end.height}px` }],
    { id: "reflow", duration: MOVE_MS, easing: MOVE_EASING },
  );

  let entered = 0;
  items.forEach((item, i) => {
    const to = after[i];
    const from = before.get(item);
    const x = from ? from.left - start.left - (to.left - end.left) : 0;
    const y = from ? from.top - start.top - (to.top - end.top) : 0;

    // A card from far down the list would streak past, so it fades in instead.
    if (from && Math.abs(y) < window.innerHeight) {
      if (!x && !y) return;
      item.animate(
        [{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }],
        { id: "reflow", duration: MOVE_MS, easing: MOVE_EASING },
      );
      return;
    }

    if (!inView(to)) return;
    item.animate(
      [
        { opacity: 0, transform: "translateY(14px) scale(0.97)" },
        { opacity: 1, transform: "none" },
      ],
      {
        id: "reflow",
        duration: ENTER_MS,
        delay: ENTER_DELAY_MS + entered++ * 50,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      },
    );
  });

  // React has let go of these, so they can go back in just to fade away.
  before.forEach((box, item) => {
    if (item.isConnected || !inView(box)) return;
    item.setAttribute(LEAVING, "");
    item.removeAttribute("data-swarm");
    item.inert = true;
    Object.assign(item.style, {
      position: "absolute",
      zIndex: "-1",
      left: `${box.left - start.left}px`,
      top: `${box.top - start.top}px`,
      width: `${box.width}px`,
      height: `${box.height}px`,
    });
    list.append(item);
    const fade = item.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "scale(0.96)" },
      ],
      { duration: LEAVE_MS, easing: "ease-out", fill: "forwards" },
    );
    fade.onfinish = () => item.remove();
  });
}
