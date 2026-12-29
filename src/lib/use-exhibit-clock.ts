'use client';
import { useEffect, useRef } from 'react';
/** Explicit playback runs only while its exhibit is visible and the tab is active. */
export function useExhibitClock(
  selector: string,
  enabled: boolean,
  delay: number,
  tick: () => void,
) {
  const callback = useRef(tick);
  useEffect(() => {
    callback.current = tick;
  }, [tick]);
  useEffect(() => {
    if (!enabled) return;
    let visible = true;
    const element = document.querySelector(selector);
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    });
    if (element) observer.observe(element);
    const timer = setInterval(() => {
      if (visible && !document.hidden) callback.current();
    }, delay);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [selector, enabled, delay]);
}
