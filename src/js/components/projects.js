/* ==========================================================================
   FEATURED PROJECTS & CASE STUDY MODAL COMPONENT (Preserved Complete Template)
   ========================================================================== */

import { PROJECTS_DATA } from '../data/projects.js';
import { openModal } from '../utils/modal.js';

export function renderProjects() {
  const container = document.getElementById('projects');
  if (!container) return;

  container.className = 'section';
  container.innerHTML = `
    <div class="container">
      <div class="section-header reveal-item">
        <span class="section-tag">Selected Works</span>
        <h2 class="section-title">Featured Case Study</h2>
        <p class="section-subtitle">Deep dive into end-to-end product design, brand identity systems, physical spatial layouts, and commercial print production.</p>
      </div>

      <div class="projects-grid">
        ${PROJECTS_DATA.map((project) => `
          <article class="project-card reveal-item" data-project-id="${project.id}">
            <div class="project-card-image-wrap">
              ${project.thumbnailImg 
                ? `<img src="${project.thumbnailImg}" alt="${project.title}" class="project-card-image" loading="lazy" onerror="this.onerror=null; this.src='.${project.thumbnailImg.substring(5)}';" />`
                : project.thumbnailSvg
              }
            </div>
            <div class="project-card-body">
              <div class="project-card-meta">
                <span class="project-card-role">${project.role}</span>
                <span class="project-card-timeline">${project.timeline}</span>
              </div>
              <h3 class="project-card-title">${project.title}</h3>
              <p class="project-card-desc">${project.subtitle}</p>

              <div class="project-card-footer">
                <div class="project-tags">
                  ${project.tags.map(tag => `<span class="meta-chip">${tag}</span>`).join('')}
                </div>
                <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                  ${project.websiteUrl ? `
                    <a href="${project.websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="padding: 6px 14px; font-size: var(--text-xs);" onclick="event.stopPropagation();">
                      <span>Live Site</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    </a>
                  ` : ''}
                  <span class="project-action-link">
                    Read Case Study
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </span>
                </div>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;

  // Attach card click handlers to open case study modal
  container.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-project-id');
      const project = PROJECTS_DATA.find((p) => p.id === projectId);
      if (project) {
        populateCaseStudyModal(project);
        openModal('case-study-modal');
      }
    });
  });
}

export function populateCaseStudyModal(project) {
  const modalBody = document.getElementById('case-study-modal-body');
  if (!modalBody) return;

  const m = project.metadata || {};
  const dd = project.designDecisions || {};
  const ch = project.challenges || {};

  modalBody.innerHTML = `
    <!-- Header & Action Row -->
    <div style="margin-bottom: var(--space-6);">
      <div style="display: flex; gap: var(--space-1); margin-bottom: var(--space-2); flex-wrap: wrap; align-items: center; justify-content: space-between;">
        <div style="display: flex; gap: var(--space-1); flex-wrap: wrap;">
          <span class="meta-chip">${project.role}</span>
          <span class="meta-chip">${project.timeline}</span>
          <span class="meta-chip">${project.category}</span>
        </div>
        ${project.websiteUrl ? `
          <a href="${project.websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 6px 16px; font-size: var(--text-xs);">
            <span>Visit Live Website</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        ` : ''}
      </div>

      <h1 style="font-size: var(--text-4xl); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-1); letter-spacing: -0.02em;">${project.title}</h1>
      <p style="font-size: var(--text-lg); color: var(--text-secondary); margin-bottom: var(--space-4);">${project.subtitle}</p>

      <!-- Main Banner Image -->
      <div style="border-radius: var(--radius-lg); overflow: hidden; border: 1px solid var(--border-medium); background: var(--bg-surface-elevated);">
        ${project.thumbnailImg 
          ? `<img src="${project.thumbnailImg}" alt="${project.title}" style="width: 100%; height: auto; max-height: 480px; object-fit: contain; background: #FAF9F6;" onerror="this.onerror=null; this.src='.${project.thumbnailImg.substring(5)}';" />`
          : project.thumbnailSvg
        }
      </div>
    </div>

    <!-- Complete Case Study Section Flow -->
    <div style="display: flex; flex-direction: column; gap: var(--space-6);">
      
      <!-- 01 Overview & Production Challenges -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-4);">
        <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-1);">Overview</h4>
          <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${project.overview}</p>
        </div>
        <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-1);">Production Challenges</h4>
          <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${project.problem || project.challenge}</p>
        </div>
      </div>

      <!-- 02 Primary Goal & Project Scope -->
      <div style="background: var(--bg-surface-elevated); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-medium);">
        <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-1);">Primary Goal</h4>
        <p style="font-size: var(--text-base); font-weight: 500; color: var(--text-primary); line-height: 1.5; margin-bottom: var(--space-2);">${project.goal || project.businessGoal}</p>
        ${(project.scope || project.constraints) ? `
          <h5 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">Project Scope & Deliverables</h5>
          <ul style="display: flex; flex-direction: column; gap: 4px;">
            ${(project.scope || project.constraints).map(s => `<li style="font-size: var(--text-xs); color: var(--text-secondary);">• ${s}</li>`).join('')}
          </ul>
        ` : ''}
      </div>

      <!-- 03 Visual Identity & Large-Format Production Gallery -->
      ${project.gallery ? `
        <div>
          <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-3);">Visual Identity & Large-Format Print Assets</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-4);">
            ${project.gallery.map(item => `
              <div style="background: var(--bg-surface-elevated); border: 1px solid var(--border-medium); border-radius: var(--radius-md); overflow: hidden;">
                <div style="background: #FAFAF7; padding: var(--space-2); display: flex; align-items: center; justify-content: center; border-bottom: 1px solid var(--border-subtle);">
                  <img src="${item.src}" alt="${item.title}" style="width: 100%; height: 240px; object-fit: contain;" onerror="this.onerror=null; this.src='.${item.src.substring(5)}';" />
                </div>
                <div style="padding: var(--space-3);">
                  <h5 style="font-size: var(--text-sm); font-weight: 600; color: var(--text-primary); margin-bottom: 4px;">${item.title}</h5>
                  <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.5;">${item.caption}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- 04 Research & Readability Studies -->
      ${project.research ? `
        <div>
          <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-2);">Research & Readability Studies</h3>
          <ul style="display: flex; flex-direction: column; gap: var(--space-1); margin-bottom: var(--space-3);">
            ${project.research.map(r => `
              <li style="font-size: var(--text-sm); color: var(--text-secondary); display: flex; align-items: flex-start; gap: 8px;">
                <span style="color: var(--text-primary); margin-top: 4px;">•</span>
                <span>${r}</span>
              </li>
            `).join('')}
          </ul>

          ${project.personas ? project.personas.map(persona => `
            <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: var(--space-3); margin-top: var(--space-2);">
              <div style="font-weight: 600; color: var(--text-primary); font-size: var(--text-sm);">${persona.name} — <span style="font-weight: 400; color: var(--text-muted);">${persona.role}</span></div>
              <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 4px;">"${persona.goal}"</div>
            </div>
          `).join('') : ''}
        </div>
      ` : ''}

      <!-- 05 Information Architecture & Spacing -->
      ${project.informationArchitecture ? `
        <div>
          <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-2);">Information Architecture & Spacing</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-2);">
            ${project.informationArchitecture.map(ia => `
              <div style="padding: var(--space-2) var(--space-3); background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); font-size: var(--text-xs); color: var(--text-secondary);">
                ${ia}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- 06 Layout Exploration & Typography -->
      ${(project.wireframes || project.uiExploration) ? `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); padding: var(--space-4); border-radius: var(--radius-lg);">
          <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-1);">Layout Exploration & Typography</h3>
          ${project.wireframes ? `<p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6; margin-bottom: var(--space-2);">${project.wireframes}</p>` : ''}
          ${project.uiExploration ? `<p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${project.uiExploration}</p>` : ''}
        </div>
      ` : ''}

      <!-- 07 Design Rationale ("Why I Designed It This Way") -->
      ${dd.typography ? `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); padding: var(--space-5); border-radius: var(--radius-lg);">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: var(--space-3);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C5A059" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary);">Why I Designed It This Way (Design Rationale)</h3>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--space-3);">
            <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
              <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase;">Typography Choices</div>
              <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.6; margin-top: 4px;">${dd.typography}</p>
            </div>
            <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
              <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase;">Spacing & Grid</div>
              <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.6; margin-top: 4px;">${dd.spacing}</p>
            </div>
            <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
              <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase;">Visual Hierarchy</div>
              <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.6; margin-top: 4px;">${dd.hierarchy}</p>
            </div>
            <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
              <div style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase;">Accessibility & Color</div>
              <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.6; margin-top: 4px;">${dd.accessibility}</p>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- 08 Final Deliverables & Live Presence -->
      ${(project.finalSolution || project.websiteUrl) ? `
        <div>
          <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-2);">Final Deliverables & Live Presence</h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-1);">
            ${project.finalSolution ? project.finalSolution.map(sol => `
              <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-medium); border-radius: var(--radius-md); font-size: var(--text-sm); color: var(--text-primary); display: flex; align-items: center; gap: 10px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${sol}</span>
              </div>
            `).join('') : ''}
            ${project.websiteUrl ? `
              <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-medium); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                  <span style="font-size: var(--text-sm); color: var(--text-primary); font-weight: 500;">Live Brand Website: <strong>virundhalayaa.com</strong></span>
                </div>
                <a href="${project.websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 6px 14px; font-size: var(--text-xs);">
                  <span>Launch Website</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              </div>
            ` : ''}
          </div>
        </div>
      ` : ''}

      <!-- 09 Key Outcomes & Reflection -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-4);">
        <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">Key Outcomes</h4>
          <ul style="display: flex; flex-direction: column; gap: 6px; margin-bottom: var(--space-3);">
            ${(project.outcome || []).map(o => `
              <li style="font-size: var(--text-xs); color: var(--text-primary); font-weight: 500;">✓ ${o}</li>
            `).join('')}
          </ul>
          ${(project.toolsUsed || project.tools) ? `
            <h5 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: 4px;">Tools Used</h5>
            <div style="display: flex; flex-wrap: wrap; gap: 4px;">
              ${(project.toolsUsed || project.tools).map(t => `<span class="meta-chip">${t}</span>`).join('')}
            </div>
          ` : ''}
        </div>
        <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">Reflection & Key Takeaway</h4>
          <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.6;">${project.lessonsLearned || project.reflection}</p>
        </div>
      </div>

    </div>
  `;
}
