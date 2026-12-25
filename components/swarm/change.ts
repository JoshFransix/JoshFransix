const CHANGE = "swarm:change";

/** Tells the swarm that the page content it draws or outlines has changed. */
export const announceChange = () => window.dispatchEvent(new Event(CHANGE));

export const onChange = (listener: () => void, signal: AbortSignal) =>
  window.addEventListener(CHANGE, listener, { signal });
