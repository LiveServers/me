import { useState, useEffect, useRef } from "react";
export const sections = [
  "Meet Brian",
  "Experience",
  "Projects",
  "Articles & Content",
];
export const hashes = ["meet", "experience", "projects", "articles"];
export function useNavigation() {
  const [index, set] = useState(0);

  const frame = useRef<HTMLDivElement>(null);
  const active = useRef(0);
  function go(i: number, push = true) {
    if (i < 0 || i >= sections.length) return;
    const mobile = matchMedia("(max-width: 900px)").matches;
    if (push && location.hash !== "#" + hashes[i])
      history.pushState(null, "", "#" + hashes[i]);
    if (mobile) {
      active.current = i;
      set(i);
      document.getElementById(i ? hashes[i] : "intro")?.scrollIntoView();
      return;
    }
    if (i === active.current) return;

    if (frame.current?.querySelector(".slide:focus-within"))
      frame.current.focus({ preventScroll: true });
    active.current = i;
    set(i);
  }
  useEffect(() => {
    const mobile = matchMedia("(max-width: 900px)");
    function sync() {
      go(Math.max(0, hashes.indexOf(location.hash.slice(1))), false);
    }
    function track() {
      if (!mobile.matches) return;
      let i = 0;
      hashes.forEach((name, j) => {
        if (
          (document.getElementById(name)?.getBoundingClientRect().top ??
            Infinity) <
          innerHeight * 0.42
        )
          i = j;
      });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3)
        i = 3;
      active.current = i;
      set(i);
    }
    sync();
    let total = 0,
      last = -Infinity,
      locked = 0,
      consumed = false,
      start = 0,
      x = 0;
    function panel() {
      return frame.current?.querySelectorAll<HTMLElement>(".slide")[
        active.current
      ];
    }
    function canScroll(d: number) {
      const p = panel();
      return (
        p &&
        (d > 0
          ? p.scrollHeight - p.clientHeight - p.scrollTop > 2
          : p.scrollTop > 2)
      );
    }
    function skip() {
      return mobile.matches || document.querySelector("dialog[open]");
    }
    function wheel(e: WheelEvent) {
      if (skip() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY))
        return;
      const now = performance.now(),
        dy = e.deltaY * (e.deltaMode ? 32 : 1);
      if (now - last > 180) {
        total = 0;
        consumed = false;
      }
      last = now;
      if (now < locked) {
        consumed = true;
        return;
      }
      if (canScroll(dy)) {
        consumed = true;
        if (!panel()?.contains(e.target as Node)) panel()?.scrollBy(0, dy);
        return;
      }
      if (consumed) return;
      if (total * dy < 0) total = 0;
      total += dy;
      if (Math.abs(total) >= 45) {
        consumed = true;
        locked = now + 680;
        go(active.current + Math.sign(total));
      }
    }
    function key(e: KeyboardEvent) {
      if (
        skip() ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.target instanceof HTMLInputElement
      )
        return;
      const d = (
        { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 } as Record<
          string,
          number
        >
      )[e.key];
      if (!d && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      if (!d) go(e.key === "Home" ? 0 : 3);
      else if (canScroll(d))
        panel()?.scrollBy(
          0,
          d * (e.key.startsWith("Page") ? innerHeight * 0.55 : 90),
        );
      else if (!e.repeat) go(active.current + d);
    }
    let inside = false,
      blocked = false;
    function touch(e: TouchEvent) {
      start = e.touches[0].clientY;
      x = e.touches[0].clientX;
      inside = !!panel()?.contains(e.target as Node);
      blocked = e.touches.length !== 1;
    }
    function move(e: TouchEvent) {
      if (inside && canScroll(start - e.touches[0].clientY)) blocked = true;
    }
    function end(e: TouchEvent) {
      const dy = start - e.changedTouches[0].clientY;
      if (
        skip() ||
        blocked ||
        Math.abs(dy) < Math.max(55, Math.abs(x - e.changedTouches[0].clientX))
      )
        return;
      if (canScroll(dy)) {
        if (!inside) panel()?.scrollBy(0, dy);
        return;
      }
      go(active.current + Math.sign(dy));
    }
    const controller = new AbortController(),
      signal = controller.signal;
    window.addEventListener("popstate", sync, { signal });
    window.addEventListener("hashchange", sync, { signal });
    window.addEventListener("scroll", track, { signal });
    mobile.addEventListener("change", sync, { signal });
    window.addEventListener("wheel", wheel, { passive: true, signal });
    window.addEventListener("keydown", key, { signal });
    window.addEventListener("touchstart", touch, { signal });
    window.addEventListener("touchmove", move, { signal });
    window.addEventListener("touchend", end, { signal });
    return () => controller.abort();
  }, []);
  return { index, go, frame };
}
