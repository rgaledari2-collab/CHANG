let lockCount = 0;
let savedScrollY = 0;
let savedHash = '';

let savedHtmlOverflow = '';
let savedHtmlOverscroll = '';
let savedHtmlScrollBehavior = '';

let savedBodyOverflow = '';
let savedBodyOverscroll = '';
let savedBodyPosition = '';
let savedBodyTop = '';
let savedBodyLeft = '';
let savedBodyRight = '';
let savedBodyWidth = '';
let savedBodyPaddingRight = '';
let savedBodyTouchAction = '';

// Short-circuit scrollHeight > clientHeight before calling getComputedStyle
// to avoid unnecessary style recalculations during fast wheel/touch gestures.
function getVerticalScrollableAncestor(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  let current: HTMLElement | null = target instanceof HTMLElement ? target : target.parentElement;

  while (current && current !== document.body && current !== document.documentElement) {
    const isDialog = current.getAttribute('role') === 'dialog';
    if (current.scrollHeight > current.clientHeight + 1) {
      const overflowY = window.getComputedStyle(current).overflowY;
      if (overflowY === 'auto' || overflowY === 'scroll') {
        return current;
      }
    }
    if (isDialog) break;
    current = current.parentElement;
  }
  return null;
}

function getHorizontalScrollableAncestor(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  let current: HTMLElement | null = target instanceof HTMLElement ? target : target.parentElement;

  while (current && current !== document.body && current !== document.documentElement) {
    const isDialog = current.getAttribute('role') === 'dialog';
    if (current.scrollWidth > current.clientWidth + 1) {
      const overflowX = window.getComputedStyle(current).overflowX;
      if (overflowX === 'auto' || overflowX === 'scroll') {
        return current;
      }
    }
    if (isDialog) break;
    current = current.parentElement;
  }
  return null;
}

function isInsideOpenDialog(target: EventTarget | null): boolean {
  return target instanceof Element && Boolean(target.closest('[role="dialog"]'));
}

function handleLockedWheel(e: WheelEvent) {
  if (e.ctrlKey) return; // Allow browser pinch-zoom
  if (!isInsideOpenDialog(e.target)) {
    e.preventDefault();
    return;
  }

  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
    if (!getHorizontalScrollableAncestor(e.target)) {
      e.preventDefault();
    }
    return;
  }

  const vScroll = getVerticalScrollableAncestor(e.target);
  if (!vScroll) {
    e.preventDefault();
    return;
  }

  const atTop = vScroll.scrollTop <= 0 && e.deltaY < 0;
  const atBottom =
    vScroll.scrollTop + vScroll.clientHeight >= vScroll.scrollHeight - 1 &&
    e.deltaY > 0;
  if (atTop || atBottom) {
    e.preventDefault();
  }
}

let lastTouchY = 0;

function handleLockedTouchStart(e: TouchEvent) {
  if (e.touches.length === 1) {
    lastTouchY = e.touches[0].clientY;
  }
}

function handleLockedTouchMove(e: TouchEvent) {
  if (e.touches.length > 1) return; // Allow pinch zoom
  if (!(e.target instanceof Element)) {
    e.preventDefault();
    return;
  }

  // Allow interactive range sliders inside dialogs (e.g. metronome BPM)
  if (e.target.closest('input[type="range"], [data-allow-touch]')) {
    return;
  }

  if (!isInsideOpenDialog(e.target)) {
    e.preventDefault();
    return;
  }

  const currentY = e.touches[0].clientY;
  const deltaY = lastTouchY - currentY;
  lastTouchY = currentY;

  const vScroll = getVerticalScrollableAncestor(e.target);
  if (!vScroll) {
    if (!getHorizontalScrollableAncestor(e.target)) {
      e.preventDefault();
    }
    return;
  }

  const atTop = vScroll.scrollTop <= 0 && deltaY < 0;
  const atBottom =
    vScroll.scrollTop + vScroll.clientHeight >= vScroll.scrollHeight - 1 &&
    deltaY > 0;
  if (atTop || atBottom) {
    e.preventDefault();
  }
}

/**
 * Zero-overhead-when-idle reference-counted scroll lock for modals, drawers, and lightboxes.
 * Listeners are attached only while a dialog is open and detached immediately on close.
 */
export function acquireBodyScrollLock(touchAction?: string): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return () => {};
  }

  if (lockCount === 0) {
    const html = document.documentElement;
    const body = document.body;

    savedScrollY = window.scrollY || window.pageYOffset || html.scrollTop || 0;
    savedHash = window.location.hash;

    savedHtmlOverflow = html.style.overflow;
    savedHtmlOverscroll = html.style.overscrollBehavior;
    savedHtmlScrollBehavior = html.style.scrollBehavior;

    savedBodyOverflow = body.style.overflow;
    savedBodyOverscroll = body.style.overscrollBehavior;
    savedBodyPosition = body.style.position;
    savedBodyTop = body.style.top;
    savedBodyLeft = body.style.left;
    savedBodyRight = body.style.right;
    savedBodyWidth = body.style.width;
    savedBodyPaddingRight = body.style.paddingRight;
    savedBodyTouchAction = body.style.touchAction;

    const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth);

    html.classList.add('chang-scroll-locked');
    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';

    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    body.style.position = 'fixed';
    body.style.top = `-${savedScrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    if (touchAction) {
      body.style.touchAction = touchAction;
    }
    if (scrollbarWidth > 0) {
      const currentPad = parseFloat(window.getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${currentPad + scrollbarWidth}px`;
    }

    document.addEventListener('wheel', handleLockedWheel, { passive: false, capture: true });
    document.addEventListener('touchstart', handleLockedTouchStart, { passive: true, capture: true });
    document.addEventListener('touchmove', handleLockedTouchMove, { passive: false, capture: true });
  }
  lockCount += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      const html = document.documentElement;
      const body = document.body;

      document.removeEventListener('wheel', handleLockedWheel, { capture: true });
      document.removeEventListener('touchstart', handleLockedTouchStart, { capture: true });
      document.removeEventListener('touchmove', handleLockedTouchMove, { capture: true });

      html.classList.remove('chang-scroll-locked');
      html.style.overflow = savedHtmlOverflow;
      html.style.overscrollBehavior = savedHtmlOverscroll;

      body.style.overflow = savedBodyOverflow;
      body.style.overscrollBehavior = savedBodyOverscroll;
      body.style.position = savedBodyPosition;
      body.style.top = savedBodyTop;
      body.style.left = savedBodyLeft;
      body.style.right = savedBodyRight;
      body.style.width = savedBodyWidth;
      body.style.paddingRight = savedBodyPaddingRight;
      body.style.touchAction = savedBodyTouchAction;

      const sameLocation = window.location.hash === savedHash;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, sameLocation ? savedScrollY : 0);
      html.style.scrollBehavior = savedHtmlScrollBehavior;
    }
  };
}

/**
 * Normalize Persian (۰-۹) and Arabic-Indic (٠-٩) digits to ASCII 0-9
 * so phone numbers, cards, CVV2, OTP, and captcha inputs validate reliably.
 */
export function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}
