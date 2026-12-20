let lockCount = 0;
let savedOverflow = '';
let savedTouchAction = '';

/**
 * Reference-counted body scroll lock so stacked or rapid-transition modals
 * never prematurely unlock scrolling or leave the page stuck unscrollable.
 */
export function acquireBodyScrollLock(touchAction?: string): () => void {
  if (typeof document === 'undefined') return () => {};

  if (lockCount === 0) {
    savedOverflow = document.body.style.overflow;
    savedTouchAction = document.body.style.touchAction;
    document.body.style.overflow = 'hidden';
    if (touchAction) {
      document.body.style.touchAction = touchAction;
    }
  }
  lockCount += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      document.body.style.overflow = savedOverflow;
      document.body.style.touchAction = savedTouchAction;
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
