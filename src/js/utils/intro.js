/* ==========================================================================
   INTERACTIVE OPENING SEQUENCE
   Apple / Linear / Arc / Vercel Inspired Digital Product Entrance
   Dineshram K • Product Designer Portfolio
   ========================================================================== */

export function initOpeningSequence(onComplete) {
  const SESSION_KEY = 'dineshram_portfolio_intro';

  // 01. Accessibility & Session Checks
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasSeenIntro = sessionStorage.getItem(SESSION_KEY) === 'true';

  if (prefersReducedMotion || hasSeenIntro) {
    skipIntroImmediate(onComplete);
    return;
  }

  // 02. Inject Opening Overlay Markup if not present
  let overlay = document.getElementById('intro-sequence');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'intro-sequence';
    overlay.className = 'intro-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Interactive opening sequence');
    overlay.innerHTML = `
      <div class="intro-center-stage">
        <div id="intro-logo" class="intro-logo-box">
          <svg class="intro-d-monogram" width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="64" rx="16" fill="#FFFFFF" stroke="#D8D8CF" stroke-width="1.5"/>
            <path d="M22 18H34C41.1797 18 47 23.8203 47 31V33C47 40.1797 41.1797 46 34 46H22V18Z" stroke="#121214" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="22" y1="18" x2="22" y2="46" stroke="#121214" stroke-width="3.5" stroke-linecap="round"/>
          </svg>
          <div id="intro-ripple" class="intro-ripple"></div>
        </div>
      </div>

      <div id="intro-cursor" class="intro-cursor">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5.5 3.5L18.5 13.5L12 14.5L15.5 21L12.5 22.5L9 16L5.5 19.5V3.5Z" fill="#121214" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
      </div>

      <div class="intro-skip-hint">Click anywhere or press <kbd>ESC</kbd> to skip</div>
    `;
    document.body.appendChild(overlay);
  }

  const logo = document.getElementById('intro-logo');
  const cursor = document.getElementById('intro-cursor');
  const ripple = document.getElementById('intro-ripple');

  let isDismissed = false;
  let timerSequence = [];

  function dismissIntro() {
    if (isDismissed) return;
    isDismissed = true;

    // Clear active sequence timers
    timerSequence.forEach(clearTimeout);

    sessionStorage.setItem(SESSION_KEY, 'true');
    overlay.classList.add('dismissed');

    setTimeout(() => {
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
      document.body.classList.add('intro-complete');
      if (typeof onComplete === 'function') {
        onComplete();
      }
    }, 500);
  }

  // Skip Handlers (Click, Escape, Enter)
  overlay.addEventListener('click', dismissIntro);
  
  function handleKeyDown(e) {
    if (e.key === 'Escape' || e.key === 'Enter') {
      dismissIntro();
      window.removeEventListener('keydown', handleKeyDown);
    }
  }
  window.addEventListener('keydown', handleKeyDown);

  // 03. Orchestrate 2-second Sequence Timeline
  // Step 1: Logo Fade & Scale (0ms - 300ms)
  timerSequence.push(setTimeout(() => {
    if (logo) logo.classList.add('appear');
  }, 100));

  // Step 2: Realistic Cursor Entrance (400ms - 1000ms)
  timerSequence.push(setTimeout(() => {
    if (cursor) {
      cursor.classList.add('visible');
      cursor.classList.add('at-logo');
    }
  }, 400));

  // Step 3: Hover Response (1000ms - 1150ms)
  timerSequence.push(setTimeout(() => {
    if (logo) logo.classList.add('hovered');
  }, 1000));

  // Step 4: Click Feedback & Ripple (1150ms - 1270ms)
  timerSequence.push(setTimeout(() => {
    if (cursor) cursor.classList.add('clicked');
    if (logo) {
      logo.classList.remove('hovered');
      logo.classList.add('clicked');
    }
    if (ripple) ripple.classList.add('active');
  }, 1150));

  // Step 5: Smooth Dissolve to Portfolio (1270ms - 1850ms)
  timerSequence.push(setTimeout(() => {
    dismissIntro();
  }, 1300));
}

function skipIntroImmediate(onComplete) {
  sessionStorage.setItem('dineshram_portfolio_intro', 'true');
  const overlay = document.getElementById('intro-sequence');
  if (overlay && overlay.parentNode) {
    overlay.parentNode.removeChild(overlay);
  }
  document.body.classList.add('intro-complete');
  if (typeof onComplete === 'function') {
    onComplete();
  }
}
