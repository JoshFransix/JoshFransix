const CHANGE = "swarm:change";
const LIVE = "swarm:live";

/** Tells the swarm that the page content it draws or outlines has changed. */
export const announceChange = () => window.dispatchEvent(new Event(CHANGE));

export const onChange = (listener: () => void, signal: AbortSignal) =>
  window.addEventListener(CHANGE, listener, { signal });

/** Tells the page that the swarm now draws the headline word. */
export const announceLive = () => window.dispatchEvent(new Event(LIVE));

export const onLive = (listener: () => void, signal: AbortSignal) =>
  window.addEventListener(LIVE, listener, { signal });
