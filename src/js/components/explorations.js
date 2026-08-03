/* ==========================================================================
   VISUAL EXPLORATIONS COMPONENT
   Interactive Modal Viewer & Navigation System
   ========================================================================== */

import { EXPLORATIONS_DATA } from '../data/explorations.js';
import { openModal } from '../utils/modal.js';

export function renderExplorations() {
  const container = document.getElementById('explorations');
  if (!container) return;

  container.className = 'section';
  container.innerHTML = `
    <div class="container">
      <div class="section-header reveal-item">
        <span class="section-tag">Visual Explorations</span>
        <h2 class="section-title">Visual Explorations</h2>
        <p class="section-subtitle">A curated collection of interface explorations, visual concepts, and branding exercises that showcase craftsmanship in UI design, typography, composition, and visual storytelling.</p>
      </div>

      <div class="explorations-grid">
        ${EXPLORATIONS_DATA.map((item, idx) => `
          <div 
            class="exploration-card reveal-item" 
            data-exploration-id="${item.id}"
            style="--stagger-delay: ${idx * 120}ms;"
            tabindex="0"
            role="button"
            aria-label="${item.title}"
          >
            <div class="exploration-image-wrap">
              <img 
                src="${item.image}" 
                alt="${item.title}" 
                class="exploration-image" 
                loading="lazy" 
                onerror="this.onerror=null; this.src='.${item.image.substring(5)}';" 
              />
            </div>
            <div class="exploration-body">
              <div class="exploration-meta">
                <span class="exploration-category">${item.category}</span>
              </div>
              <h3 class="exploration-title">${item.title}</h3>
              <p class="exploration-desc">${item.description}</p>
              
              <div class="exploration-tags">
                ${item.focus.map(tag => `<span class="meta-chip">${tag}</span>`).join('')}
              </div>

              <div class="exploration-footer">
                <span class="exploration-action-link">
                  <span>View Exploration</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Attach card click & keypress handlers to open exploration detail modal
  container.querySelectorAll('.exploration-card').forEach((card) => {
    const handleOpen = () => {
      const explorationId = card.getAttribute('data-exploration-id');
      const index = EXPLORATIONS_DATA.findIndex((e) => e.id === explorationId);
      if (index !== -1) {
        populateExplorationModal(index);
        openModal('exploration-modal');
      }
    };

    card.addEventListener('click', handleOpen);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    });
  });
}

export function populateExplorationModal(index) {
  const modalBody = document.getElementById('exploration-modal-body');
  if (!modalBody) return;

  const item = EXPLORATIONS_DATA[index];
  if (!item) return;

  const prevIndex = (index - 1 + EXPLORATIONS_DATA.length) % EXPLORATIONS_DATA.length;
  const nextIndex = (index + 1) % EXPLORATIONS_DATA.length;

  modalBody.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--space-5);">
      
      <!-- Top Actions & Meta Bar -->
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-2);">
        <div style="display: flex; gap: var(--space-1); flex-wrap: wrap;">
          <span class="meta-chip">${item.category}</span>
          <span class="meta-chip">${item.role || 'UI/UX Designer'}</span>
          <span class="meta-chip">${item.year || '2026'}</span>
        </div>
        <a href="${item.dribbbleUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 6px 16px; font-size: var(--text-xs);">
          <span>View on Dribbble</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </div>

      <!-- Title & Summary -->
      <div>
        <h1 style="font-size: var(--text-3xl); font-weight: 700; color: var(--text-primary); margin-bottom: 6px;">${item.title}</h1>
        <p style="font-size: var(--text-base); color: var(--text-secondary); line-height: 1.6;">${item.description}</p>
      </div>

      <!-- High Resolution Artwork Display -->
      <div style="border-radius: var(--radius-lg); overflow: hidden; border: 1px solid var(--border-medium); background: #FAF9F6; box-shadow: var(--shadow-card);">
        <img src="${item.image}" alt="${item.title}" style="width: 100%; height: auto; max-height: 560px; object-fit: contain; display: block;" onerror="this.onerror=null; this.src='.${item.image.substring(5)}';" />
      </div>

      <!-- Design Challenge & Tools Breakdown -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--space-4);">
        <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">Design Challenge & Approach</h4>
          <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.6;">${item.challenge || item.description}</p>
        </div>
        <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">Tools & Platform</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: var(--space-2);">
            ${(item.tools || ['Figma']).map(t => `<span class="meta-chip">${t}</span>`).join('')}
          </div>
          <div style="font-size: var(--text-xs); color: var(--text-muted);">Platform: <strong style="color: var(--text-primary);">${item.platform || 'Web Concept'}</strong></div>
        </div>
      </div>

      <!-- Primary Focus Badges -->
      <div>
        <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: 8px;">Primary Focus Areas</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
          ${item.focus.map(f => `<span class="chip">${f}</span>`).join('')}
        </div>
      </div>

      <!-- Modal Footer Prev/Next Navigation Controls -->
      <div style="display: flex; align-items: center; justify-content: space-between; padding-top: var(--space-3); border-top: 1px solid var(--border-subtle);">
        <button id="exp-prev-btn" class="btn btn-secondary" style="padding: 6px 14px; font-size: var(--text-xs);">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
          <span>Previous Concept</span>
        </button>
        <span style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted);">${index + 1} of ${EXPLORATIONS_DATA.length}</span>
        <button id="exp-next-btn" class="btn btn-secondary" style="padding: 6px 14px; font-size: var(--text-xs);">
          <span>Next Concept</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>

    </div>
  `;

  // Attach Prev/Next modal navigation handlers
  const prevBtn = modalBody.querySelector('#exp-prev-btn');
  const nextBtn = modalBody.querySelector('#exp-next-btn');

  if (prevBtn) prevBtn.addEventListener('click', () => populateExplorationModal(prevIndex));
  if (nextBtn) nextBtn.addEventListener('click', () => populateExplorationModal(nextIndex));
}
