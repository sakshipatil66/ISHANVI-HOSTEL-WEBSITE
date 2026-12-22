import { useEffect, useRef, RefObject } from 'react';

let activeDialogCount = 0;
let previousBodyOverflow = '';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Checks whether an accessible modal dialog is currently open in the DOM.
 */
export function isOverlayDialogOpen(): boolean {
  if (typeof document === 'undefined') return false;
  return activeDialogCount > 0 || Boolean(document.querySelector('[role="dialog"][aria-modal="true"]'));
}

/**
 * Returns true if the event target is an editable form control or contenteditable region.
 */
export function isEditableEventTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement
  ) {
    return true;
  }
  return target.isContentEditable || Boolean(target.closest('[contenteditable="true"]'));
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((el) => {
    if (el.getAttribute('aria-hidden') === 'true') return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
}

interface UseDialogFocusOptions {
  isOpen: boolean;
  containerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Manages modal/lightbox keyboard accessibility:
 * - Saves and restores focus to the trigger element on close/unmount
 * - Marks background sibling branches inert while open so keyboard cannot reach them
 * - Locks body scrolling while open (ref-counted)
 * - Traps Tab / Shift+Tab inside the dialog container
 * - Handles Escape to close
 */
export function useDialogFocus({
  isOpen,
  containerRef,
  onClose,
  initialFocusRef,
}: UseDialogFocusOptions): void {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const container = containerRef.current;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    // Ref-counted body scroll lock
    if (activeDialogCount === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    activeDialogCount += 1;

    // Mark background sibling subtrees inert up to document.body
    const modifiedSiblings = new Map<HTMLElement, { inert: boolean; ariaHidden: string | null }>();
    if (container) {
      let current: HTMLElement | null = container;
      while (current && current.parentElement && current !== document.body) {
        const parent: HTMLElement = current.parentElement;
        for (const child of Array.from(parent.children)) {
          if (child !== current && child instanceof HTMLElement) {
            modifiedSiblings.set(child, {
              inert: child.inert,
              ariaHidden: child.getAttribute('aria-hidden'),
            });
            child.inert = true;
            child.setAttribute('aria-hidden', 'true');
          }
        }
        current = parent;
      }
    }

    // Move initial focus inside dialog
    const focusTimer = window.requestAnimationFrame(() => {
      const el = containerRef.current;
      if (!el) return;
      const preferred = initialFocusRef?.current;
      if (preferred && !preferred.hasAttribute('disabled')) {
        preferred.focus();
        return;
      }
      const focusables = getFocusableElements(el);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        el.focus();
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      const el = containerRef.current;
      if (!el) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getFocusableElements(el);
        if (focusables.length === 0) {
          e.preventDefault();
          el.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (!el.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handleFocusIn = (e: FocusEvent) => {
      const el = containerRef.current;
      if (!el) return;
      if (e.target instanceof Node && !el.contains(e.target)) {
        const focusables = getFocusableElements(el);
        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          el.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('focusin', handleFocusIn, true);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('focusin', handleFocusIn, true);

      // Restore sibling inert / aria-hidden attributes
      modifiedSiblings.forEach((prev, node) => {
        node.inert = prev.inert;
        if (prev.ariaHidden === null) {
          node.removeAttribute('aria-hidden');
        } else {
          node.setAttribute('aria-hidden', prev.ariaHidden);
        }
      });

      // Release body scroll lock when last dialog closes
      activeDialogCount = Math.max(0, activeDialogCount - 1);
      if (activeDialogCount === 0) {
        document.body.style.overflow = previousBodyOverflow;
      }

      // Return focus to the element that triggered the dialog
      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, containerRef, initialFocusRef]);
}
