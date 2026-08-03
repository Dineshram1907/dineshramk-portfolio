/* ==========================================================================
   APPLICATION ENTRY POINT
   Apple / Linear / Arc / Vercel Aesthetic
   ========================================================================== */

import { renderNav } from './components/nav.js';
import { renderHero } from './components/hero.js';
import { renderAbout } from './components/about.js';
import { renderProjects } from './components/projects.js';
import { renderExplorations } from './components/explorations.js';
import { renderProcess } from './components/process.js';
import { renderSkills } from './components/skills.js';
import { renderExperience } from './components/experience.js';
import { renderContact } from './components/contact.js';
import { renderResumeModal } from './components/resume.js';
import { initCustomCursor } from './components/cursor.js';

import { initScrollReveals } from './utils/animations.js';
import { closeModal } from './utils/modal.js';
import { initOpeningSequence } from './utils/intro.js';

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderHero();
  renderAbout();
  renderProjects();
  renderExplorations();
  renderProcess();
  renderSkills();
  renderExperience();
  renderContact();
  renderResumeModal();
  initCustomCursor();

  initOpeningSequence(() => {
    initScrollReveals();
  });

  // Global ESC key listener for modal overlay close buttons
  document.querySelectorAll('.modal-overlay .modal-close-btn').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });
});
