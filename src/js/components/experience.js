/* ==========================================================================
   EXPERIENCE & EDUCATION TIMELINE COMPONENT
   ========================================================================== */

import { EXPERIENCE_DATA, EDUCATION_DATA } from '../data/experience.js';

export function renderExperience() {
  const container = document.getElementById('experience');
  if (!container) return;

  container.className = 'section';
  container.innerHTML = `
    <div class="container">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-8);">
        
        <!-- Experience Column -->
        <div>
          <div class="section-header reveal-item" style="margin-bottom: var(--space-4);">
            <span class="section-tag">Career Journey</span>
            <h2 class="section-title" style="font-size: var(--text-3xl);">Experience</h2>
          </div>

          <div class="timeline reveal-item">
            ${EXPERIENCE_DATA.map(item => `
              <div class="timeline-item">
                <div class="timeline-node"></div>
                <h3 class="timeline-title">${item.role}</h3>
                <div class="timeline-subtitle">${item.company} • ${item.timeline}</div>
                <p class="timeline-desc" style="margin-bottom: var(--space-2);">${item.description}</p>
                <ul style="display: flex; flex-direction: column; gap: 4px;">
                  ${item.achievements.map(ach => `
                    <li style="font-size: var(--text-xs); color: var(--text-muted); display: flex; align-items: flex-start; gap: 6px;">
                      <span>•</span>
                      <span>${ach}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Education Column -->
        <div>
          <div class="section-header reveal-item" style="margin-bottom: var(--space-4);">
            <span class="section-tag">Academic Background</span>
            <h2 class="section-title" style="font-size: var(--text-3xl);">Education</h2>
          </div>

          <div class="timeline reveal-item">
            <div class="timeline-item">
              <div class="timeline-node" style="border-color: var(--text-primary); background: var(--text-primary);"></div>
              <h3 class="timeline-title">${EDUCATION_DATA.institution}</h3>
              <div class="timeline-subtitle">${EDUCATION_DATA.degree} in ${EDUCATION_DATA.field}</div>
              <div style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted); margin-bottom: var(--space-2);">${EDUCATION_DATA.timeline}</div>
              <ul style="display: flex; flex-direction: column; gap: 6px;">
                ${EDUCATION_DATA.highlights.map(h => `
                  <li style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.5;">
                    ✓ ${h}
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  `;
}
