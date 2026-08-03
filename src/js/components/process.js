/* ==========================================================================
   DESIGN PROCESS TIMELINE COMPONENT
   Interactive Stage Selector displaying Purpose, Activities, Artifacts & Outcome
   ========================================================================== */

import { PROCESS_STAGES } from '../data/process.js';

export function renderProcess() {
  const container = document.getElementById('process');
  if (!container) return;

  container.className = 'section';
  container.innerHTML = `
    <div class="container">
      <div class="section-header reveal-item">
        <span class="section-tag">Methodology</span>
        <h2 class="section-title">Design Process Timeline</h2>
        <p class="section-subtitle">A disciplined, systematic approach to transforming ambiguity into polished production software.</p>
      </div>

      <!-- 7 Step Grid Selector -->
      <div class="process-flow reveal-item">
        ${PROCESS_STAGES.map((stage, idx) => `
          <div class="process-step ${idx === 0 ? 'active' : ''}" data-stage-id="${stage.id}" tabindex="0" role="button" aria-label="Stage ${stage.step}: ${stage.name}">
            <div class="process-number">${stage.step}</div>
            <div class="process-name">${stage.name}</div>
          </div>
        `).join('')}
      </div>

      <!-- Active Stage Detail Display -->
      <div id="process-detail-wrap" class="reveal-item">
        <!-- Rendered dynamically -->
      </div>
    </div>
  `;

  const detailWrap = document.getElementById('process-detail-wrap');
  const steps = container.querySelectorAll('.process-step');

  function updateStageDetail(stageId) {
    const stage = PROCESS_STAGES.find(s => s.id === stageId);
    if (!stage || !detailWrap) return;

    detailWrap.innerHTML = `
      <div class="process-detail-card">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2); flex-wrap: wrap; gap: 8px;">
          <div style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted); text-transform: uppercase;">STAGE ${stage.step} OF 07</div>
          <span class="meta-chip" style="background: var(--bg-surface); color: var(--text-primary); font-weight: 600;">${stage.name} Phase</span>
        </div>

        <h3 style="font-size: var(--text-2xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-1);">${stage.summary}</h3>
        
        <!-- Purpose Statement -->
        <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6; margin-bottom: var(--space-4); max-width: 850px; font-weight: 500;">
          <strong style="color: var(--text-primary);">Purpose:</strong> ${stage.purpose}
        </p>

        <!-- Activities & Outcome Grid -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--space-4); margin-bottom: var(--space-4);">
          <div style="background: var(--bg-surface); padding: var(--space-3); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">Core Activities</h4>
            <ul style="display: flex; flex-direction: column; gap: 6px;">
              ${stage.activities.map(act => `<li style="font-size: var(--text-xs); color: var(--text-secondary);">• ${act}</li>`).join('')}
            </ul>
          </div>

          <div style="background: var(--bg-surface); padding: var(--space-3); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">Strategic Outcome</h4>
            <p style="font-size: var(--text-xs); color: var(--text-primary); font-weight: 500; line-height: 1.6;">✓ ${stage.outcome}</p>
          </div>
        </div>

        <!-- Primary Deliverables & Artifacts -->
        <div>
          <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">Key Deliverables & Artifacts</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${stage.artifacts.map(art => `<span class="meta-chip">${art}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Initialize first stage
  updateStageDetail(PROCESS_STAGES[0].id);

  // Attach click & keyboard events
  steps.forEach((step) => {
    const handleSelect = () => {
      steps.forEach(s => s.classList.remove('active'));
      step.classList.add('active');
      const stageId = step.getAttribute('data-stage-id');
      updateStageDetail(stageId);
    };

    step.addEventListener('click', handleSelect);
    step.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSelect();
      }
    });
  });
}
