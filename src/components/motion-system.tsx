'use client';
import { useEffect, type ComponentProps } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export function MotionSystem() {
  const path = usePathname();
  useEffect(() => {
    document.dispatchEvent(new Event('portfolio-route-ready'));
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;
    const animations: Animation[] = [];
    const surfaces = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          (entry.target as HTMLElement).dataset.motionActive = String(entry.isIntersecting);
        }),
      { rootMargin: '50px' },
    );
    document
      .querySelectorAll('.engineering-atlas,.morph-story')
      .forEach((el) => surfaces.observe(el));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          animations.push(
            entry.target.animate(
              [{ transform: 'translateY(12px)' }, { transform: 'translateY(0)' }],
              { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' },
            ),
          );
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    const stop = () => {
      if (media.matches) animations.forEach((a) => a.cancel());
    };
    media.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      surfaces.disconnect();
      animations.forEach((a) => a.cancel());
      media.removeEventListener('change', stop);
    };
  }, [path]);
  return null;
}

export function TransitionLink({ onClick, ...props }: ComponentProps<typeof Link>) {
  const router = useRouter();
  return (
    <Link
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          event.shiftKey ||
          event.button !== 0 ||
          typeof props.href !== 'string' ||
          props.href.includes('#') ||
          !document.startViewTransition ||
          matchMedia('(prefers-reduced-motion: reduce)').matches
        )
          return;
        event.preventDefault();
        const href = props.href;
        if (new URL(href, location.href).pathname === location.pathname) {
          router.push(href);
          return;
        }
        const transition = document.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              const complete = () => {
                clearTimeout(timeout);
                document.removeEventListener('portfolio-route-ready', complete);
                resolve();
              };
              const timeout = setTimeout(complete, 1000);
              document.addEventListener('portfolio-route-ready', complete, { once: true });
              router.push(href);
            }),
        );
        transition.finished.catch(() => {});
      }}
    />
  );
}
