function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function smoothScrollToY(targetY, duration = 850) {
  if (typeof window === 'undefined') return;

  if (prefersReducedMotion()) {
    window.scrollTo({ top: targetY, behavior: 'auto' });
    return;
  }

  const startY = window.scrollY || window.pageYOffset;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return;

  let startTime = null;

  function step(timestamp) {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo({ top: Math.round(startY + distance * eased), behavior: 'instant' });

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
}

export function smoothScrollToTop(duration = 800) {
  smoothScrollToY(0, duration);
}

export function smoothScrollToElement(targetId, duration = 850, headerOffset = 72) {
  if (typeof document === 'undefined') return;
  if (targetId === 'overview') {
    smoothScrollToTop(duration);
    return;
  }
  const el = document.getElementById(targetId);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const absoluteTop = rect.top + (window.scrollY || window.pageYOffset);
  const targetY = Math.max(0, absoluteTop - headerOffset);
  smoothScrollToY(targetY, duration);
}
