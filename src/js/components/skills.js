/* ==========================================================================
   SKILLS & INTERACTIVE DESIGN SYSTEM SHOWCASE COMPONENT
   ========================================================================== */

import { SKILLS_DATA, SKILL_CATEGORIES } from '../data/skills.js';
import { showToast } from '../utils/animations.js';

export function renderSkills() {
  const container = document.getElementById('skills');
  if (!container) return;

  container.className = 'section';
  container.innerHTML = `
    <div class="container">
      <div class="section-header reveal-item">
        <span class="section-tag">Capabilities & Design Tokens</span>
        <h2 class="section-title">Skills & Interactive Design System</h2>
        <p class="section-subtitle">Core competencies across product design, design systems, and frontend engineering — alongside an interactive preview of our underlying design tokens.</p>
      </div>

      <!-- Mode Selector (Capabilities vs Interactive System) -->
      <div style="display: flex; gap: var(--space-1); margin-bottom: var(--space-4); border-bottom: 1px solid var(--border-subtle); padding-bottom: var(--space-2); flex-wrap: wrap;" class="reveal-item">
        <button id="tab-skills" class="chip active" style="padding: 8px 18px; font-weight: 600;">Skill Matrix</button>
        <button id="tab-design-system" class="chip" style="padding: 8px 18px; font-weight: 600;">Interactive Design System Showcase</button>
      </div>

      <!-- View 1: Skills & Tooling Filter Matrix -->
      <div id="view-skills" class="reveal-item">
        <div class="skills-filter" style="margin-bottom: var(--space-3);">
          ${SKILL_CATEGORIES.map((cat, idx) => `
            <button class="chip ${idx === 0 ? 'active' : ''}" data-category="${cat.id}">
              ${cat.label}
            </button>
          `).join('')}
        </div>

        <div class="skills-wrapper" id="skills-list">
          <!-- Rendered dynamically -->
        </div>
      </div>

      <!-- View 2: Interactive Design System & Component Library Showcase -->
      <div id="view-design-system" style="display: none;" class="reveal-item">
        <div style="display: flex; flex-direction: column; gap: var(--space-6);">

          <!-- 01 Color Tokens Showcase -->
          <div>
            <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">01. Color Palette Tokens</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--space-2);">
              <div style="padding: var(--space-3); background: #FAFAF7; border: 1px solid #D8D8CF; border-radius: var(--radius-md);">
                <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: #121214;">--bg-main</div>
                <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">#FAFAF7 • Parchment</div>
              </div>
              <div style="padding: var(--space-3); background: #F4F4EE; border: 1px solid #D8D8CF; border-radius: var(--radius-md);">
                <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: #121214;">--bg-surface</div>
                <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">#F4F4EE • Soft Cream</div>
              </div>
              <div style="padding: var(--space-3); background: #121214; border-radius: var(--radius-md); color: #FFFFFF;">
                <div style="font-size: var(--text-xs); font-family: var(--font-mono);">--text-primary</div>
                <div style="font-size: 11px; opacity: 0.7; margin-top: 2px;">#121214 • Rich Charcoal</div>
              </div>
              <div style="padding: var(--space-3); background: #1B4332; border-radius: var(--radius-md); color: #FFFFFF;">
                <div style="font-size: var(--text-xs); font-family: var(--font-mono);">--accent-emerald</div>
                <div style="font-size: 11px; opacity: 0.7; margin-top: 2px;">#1B4332 • Forest Emerald</div>
              </div>
              <div style="padding: var(--space-3); background: #C5A059; border-radius: var(--radius-md); color: #FFFFFF;">
                <div style="font-size: var(--text-xs); font-family: var(--font-mono);">--accent-gold</div>
                <div style="font-size: 11px; opacity: 0.7; margin-top: 2px;">#C5A059 • Luxury Gold</div>
              </div>
            </div>
          </div>

          <!-- 02 Typography Scale Showcase -->
          <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle);">
            <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">02. Fluid Typography Scale (clamp)</h4>
            <div style="display: flex; flex-direction: column; gap: var(--space-2);">
              <div style="font-size: var(--text-4xl); font-weight: 700; color: var(--text-primary);">Hero Title (var(--text-4xl))</div>
              <div style="font-size: var(--text-2xl); font-weight: 600; color: var(--text-primary);">Section Title (var(--text-2xl))</div>
              <div style="font-size: var(--text-base); color: var(--text-secondary);">Body Regular Text (var(--text-base)) — Inter Sans-Serif Stack</div>
              <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted);">Monospace Data Tag (var(--text-xs)) — Geist Mono Stack</div>
            </div>
          </div>

          <!-- 03 Component Library Showcase -->
          <div>
            <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">03. Interactive Component Library</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--space-3);">
              
              <!-- Buttons -->
              <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
                <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); margin-bottom: var(--space-2);">BUTTON VARIANTS</div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button class="btn btn-primary" style="min-height: 40px; padding: 8px 16px; font-size: var(--text-xs);">Primary Button</button>
                  <button class="btn btn-secondary" style="min-height: 40px; padding: 8px 16px; font-size: var(--text-xs);">Secondary Button</button>
                </div>
              </div>

              <!-- Badges & Chips -->
              <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
                <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); margin-bottom: var(--space-2);">BADGES & TAGS</div>
                <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                  <span class="chip active">Active Filter</span>
                  <span class="chip">Default Chip</span>
                  <span class="meta-chip">System Tag</span>
                  <span class="meta-chip" style="background: rgba(34, 197, 94, 0.1); color: #166534;">● Status Active</span>
                </div>
              </div>

              <!-- Interactive Toast Trigger & Loading Shimmer -->
              <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
                <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); margin-bottom: var(--space-2);">INTERACTION FEEDBACK</div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button id="ds-toast-btn" class="btn btn-secondary" style="min-height: 40px; padding: 8px 14px; font-size: var(--text-xs);">
                    <span>Test Toast Feedback</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  `;

  // Filter & View Toggle Mechanics
  const tabSkills = container.querySelector('#tab-skills');
  const tabDS = container.querySelector('#tab-design-system');
  const viewSkills = container.querySelector('#view-skills');
  const viewDS = container.querySelector('#view-design-system');

  if (tabSkills && tabDS && viewSkills && viewDS) {
    tabSkills.addEventListener('click', () => {
      tabSkills.classList.add('active');
      tabDS.classList.remove('active');
      viewSkills.style.display = 'block';
      viewDS.style.display = 'none';
    });

    tabDS.addEventListener('click', () => {
      tabDS.classList.add('active');
      tabSkills.classList.remove('active');
      viewSkills.style.display = 'none';
      viewDS.style.display = 'block';
    });
  }

  // Skills List Filtering
  const skillsList = document.getElementById('skills-list');
  const filterBtns = container.querySelectorAll('.skills-filter .chip');

  function renderSkillsList(filter = 'all') {
    if (!skillsList) return;
    const filtered = filter === 'all' ? SKILLS_DATA : SKILLS_DATA.filter(s => s.category === filter);

    skillsList.innerHTML = filtered.map(skill => `
      <div class="chip" style="cursor: default; padding: 8px 16px; font-size: var(--text-sm);">
        <span style="color: var(--text-muted); font-size: 10px;">•</span>
        <span>${skill.name}</span>
      </div>
    `).join('');
  }

  renderSkillsList('all');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category');
      renderSkillsList(cat);
    });
  });

  // Toast Test Trigger
  const toastBtn = container.querySelector('#ds-toast-btn');
  if (toastBtn) {
    toastBtn.addEventListener('click', () => {
      showToast('Design System Token Validated!');
    });
  }
}
