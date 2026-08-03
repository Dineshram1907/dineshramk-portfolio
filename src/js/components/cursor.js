/* ==========================================================================
   CUSTOM CURSOR COMPONENT (Desktop Only, High Performance 60 FPS, Negative Difference Effect)
   Excludes images, profile photos, thumbnails, mockups, videos, SVG & canvas from color inversion.
   ========================================================================== */

export function initCustomCursor() {
  if (window.matchMedia('(pointer: coarse), (hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let cursor = document.getElementById('custom-cursor');
  if (!cursor) {
    cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
  }

  let mouseX = -100;
  let mouseY = -100;
  let cursorX = -100;
  let cursorY = -100;
  let isHovered = false;
  let isMediaHovered = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  const lerp = (start, end, factor) => start + (end - start) * factor;

  function render() {
    cursorX = lerp(cursorX, mouseX, 0.18);
    cursorY = lerp(cursorY, mouseY, 0.18);

    const scale = isHovered ? (isMediaHovered ? 'scale(1.4)' : 'scale(1.8)') : 'scale(1)';
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%) ${scale}`;

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);

  document.addEventListener('mouseover', (e) => {
    const isImage = e.target.closest('img, video, canvas, svg, picture, .project-card-image-wrap, .exploration-image-wrap, .portrait-container, .brand-avatar, [data-no-invert]');
    const isInteractive = e.target.closest('a, button, .project-card, .exploration-card, .btn, .chip, [role="button"]');

    if (isImage) {
      isMediaHovered = true;
      cursor.classList.add('cursor-no-invert');
    } else {
      isMediaHovered = false;
      cursor.classList.remove('cursor-no-invert');
    }

    if (isInteractive && !isImage) {
      isHovered = true;
      cursor.classList.add('cursor-hover');
    } else {
      isHovered = false;
      cursor.classList.remove('cursor-hover');
    }
  }, { passive: true });
}
