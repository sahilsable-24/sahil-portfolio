// The visitor's "Pause motion" choice, shared by the button and the spheres.
const KEY = "motion-paused";
const listeners = new Set<() => void>();
let paused: boolean | undefined;

export function isPaused() {
  if (typeof window === "undefined") return false;
  if (paused === undefined) {
    try {
      paused = localStorage.getItem(KEY) === "1";
    } catch {
      paused = false;
    }
    document.documentElement.toggleAttribute("data-paused", paused);
  }
  return paused;
}

export function setPaused(value: boolean) {
  paused = value;
  document.documentElement.toggleAttribute("data-paused", value);
  try {
    localStorage.setItem(KEY, value ? "1" : "0");
  } catch {
    // Storage is blocked: the choice lasts until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
