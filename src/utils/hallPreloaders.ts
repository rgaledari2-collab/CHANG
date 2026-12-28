import type { ConservatoryViewId } from '../components/Header';

/**
 * Shared dynamic-import loaders for lazy sub-halls so both React.lazy
 * and hover/idle preloading reuse the exact same Vite chunk promises.
 */
export const loadStory = () =>
  import('../components/Story').then((m) => ({ default: m.Story }));

export const loadStats = () =>
  import('../components/Stats').then((m) => ({ default: m.Stats }));

export const loadTeachers = () =>
  import('../components/Teachers').then((m) => ({ default: m.Teachers }));

export const loadManifesto = () =>
  import('../components/Manifesto').then((m) => ({ default: m.Manifesto }));

export const loadEvents = () =>
  import('../components/Events').then((m) => ({ default: m.Events }));

export const loadContactForm = () =>
  import('../components/ContactForm').then((m) => ({ default: m.ContactForm }));

export const loadPaymentGatewayHall = () =>
  import('../components/PaymentGatewayHall').then((m) => ({
    default: m.PaymentGatewayHall,
  }));

const prefetched = new Set<string>();

export function preloadHall(view: ConservatoryViewId): void {
  if (prefetched.has(view)) return;
  prefetched.add(view);

  switch (view) {
    case 'teachers':
      void loadTeachers();
      void loadManifesto();
      break;
    case 'gateway':
      void loadPaymentGatewayHall();
      break;
    case 'story':
      void loadStory();
      break;
    case 'stats':
      void loadStats();
      break;
    case 'events':
      void loadEvents();
      break;
    case 'contact':
      void loadContactForm();
      break;
    default:
      break;
  }
}

export function prefetchPrimaryHallsOnIdle(): () => void {
  if (typeof window === 'undefined') return () => {};
  const trigger = () => {
    preloadHall('teachers');
    preloadHall('gateway');
    preloadHall('events');
    preloadHall('contact');
  };

  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  if (typeof win.requestIdleCallback === 'function') {
    const id = win.requestIdleCallback(trigger, { timeout: 2200 });
    return () => {
      win.cancelIdleCallback?.(id);
    };
  }

  const timer = win.setTimeout(trigger, 1600);
  return () => win.clearTimeout(timer);
}
