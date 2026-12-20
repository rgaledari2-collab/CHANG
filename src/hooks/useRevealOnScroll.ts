import { useEffect, useRef } from 'react';

interface UseRevealOnScrollOptions {
  selector?: string;
  threshold?: number;
  rootMargin?: string;
  onIntersect?: (entry: IntersectionObserverEntry) => void;
}

/**
 * Observes editorial reveal elements (`.reveal-on-scroll`, `.teacher-card`,
 * `.editorial-plate`, `.editorial-rule`) inside a section and applies
 * `.is-visible` when they enter the viewport. Also watches for dynamically
 * inserted nodes (e.g., after branch/tab filtering) so items never stall invisible.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLElement>({
  selector = '.reveal-on-scroll, .teacher-card, .editorial-plate, .editorial-rule',
  threshold = 0.06,
  rootMargin = '0px 0px -36px 0px',
  onIntersect,
}: UseRevealOnScrollOptions = {}) {
  const containerRef = useRef<T>(null);
  const onIntersectRef = useRef(onIntersect);

  useEffect(() => {
    onIntersectRef.current = onIntersect;
  }, [onIntersect]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const collectTargets = (root: ParentNode): HTMLElement[] => {
      const found = Array.from(root.querySelectorAll<HTMLElement>(selector));
      if (root === container && container.matches(selector)) {
        return [container, ...found];
      }
      return found;
    };

    const revealAll = (items: HTMLElement[]) => {
      items.forEach((el) => el.classList.add('is-visible'));
    };

    // Fallback for environments without IntersectionObserver
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      revealAll(collectTargets(container));
      return;
    }

    // Respect user reduced-motion preference immediately
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      revealAll(collectTargets(container));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            onIntersectRef.current?.(entry);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    const observeElement = (el: HTMLElement) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    };

    collectTargets(container).forEach(observeElement);

    // Watch for newly mounted cards/plates after branch or filter changes
    let mutationObserver: MutationObserver | null = null;
    if ('MutationObserver' in window) {
      mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (!(node instanceof HTMLElement)) return;
            if (node.matches(selector)) {
              observeElement(node);
            }
            node.querySelectorAll<HTMLElement>(selector).forEach(observeElement);
          });
        });
      });

      mutationObserver.observe(container, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, [selector, threshold, rootMargin]);

  return containerRef;
}
