/* ==========================================================================
   RESUME MODAL & DOWNLOAD COMPONENT
   ========================================================================== */

import { closeModal } from '../utils/modal.js';

export function renderResumeModal() {
  let modal = document.getElementById('resume-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'resume-modal';
    modal.className = 'modal-overlay';
    modal.setAttribute('aria-hidden', 'true');
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-container">
      <div class="modal-header">
        <div style="font-weight: 600; font-size: var(--text-sm); color: var(--text-primary);">Curriculum Vitae • Dineshram K</div>
        <div style="display: flex; gap: var(--space-1); align-items: center;">
          <a 
            href="./resume.pdf" 
            download="Dineshram_K_Product_Designer_Resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            id="download-pdf-btn" 
            class="btn btn-primary resume-btn" 
            style="padding: 6px 14px; font-size: var(--text-xs);"
            aria-label="Download Dineshram K Product Designer Resume PDF"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="resume-icon"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Download Resume</span>
          </a>
          <button class="modal-close-btn" aria-label="Close modal">✕ ESC</button>
        </div>
      </div>

      <div class="modal-body" style="background: var(--bg-main); color: var(--text-primary); padding: var(--space-8);">
        <!-- Resume Header -->
        <div style="border-bottom: 1px solid var(--border-medium); padding-bottom: var(--space-4); margin-bottom: var(--space-6);">
          <h1 style="font-size: var(--text-3xl); font-weight: 700; margin-bottom: 4px;">DINESHRAM K</h1>
          <div style="font-family: var(--font-mono); font-size: var(--text-sm); color: var(--text-secondary); margin-bottom: var(--space-2);">Product Designer — UI/UX Designer | Bengaluru, Karnataka, India • dinesh54321ram@gmail.com</div>
          <p style="font-size: var(--text-sm); color: var(--text-secondary); max-width: 700px; line-height: 1.6;">
            Product Designer and UI/UX Designer with a Bachelor of Technology in Information Technology (2025). Passionate about designing intuitive, user-centered digital products through UX thinking, wireframing, prototyping, and visual design. Experienced in creating brand identities, responsive interfaces, and scalable design systems.
          </p>
        </div>

        <!-- Experience -->
        <div style="margin-bottom: var(--space-6);">
          <h2 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-3); letter-spacing: 0.05em;">Experience</h2>
          <div>
            <div style="display: flex; justify-content: space-between; align-items: baseline;">
              <h3 style="font-size: var(--text-base); font-weight: 600;">AI & Data Science Intern — Ruddo Educational Solution</h3>
              <span style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted);">Feb 2023 – May 2023</span>
            </div>
            <ul style="margin-top: 6px; display: flex; flex-direction: column; gap: 4px; font-size: var(--text-xs); color: var(--text-secondary);">
              <li>• Supported AI and data science projects by assisting with implementation, documentation, testing, and collaborative development.</li>
              <li>• Worked with Python-based workflows while gaining practical exposure to software development and project execution.</li>
            </ul>
          </div>
        </div>

        <!-- Featured Design Projects -->
        <div style="margin-bottom: var(--space-6);">
          <h2 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-3); letter-spacing: 0.05em;">Featured Projects</h2>
          
          <div style="margin-bottom: var(--space-3);">
            <div style="display: flex; justify-content: space-between; align-items: baseline;">
              <h3 style="font-size: var(--text-base); font-weight: 600;">Virundhaalayaa Restaurant Brand Identity</h3>
              <span style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted);">2026</span>
            </div>
            <ul style="margin-top: 6px; display: flex; flex-direction: column; gap: 4px; font-size: var(--text-xs); color: var(--text-secondary);">
              <li>• Designed complete visual identity including logo, restaurant banners, typography, and promotional assets using Figma & Adobe Illustrator.</li>
              <li>• Developed a consistent branding system focused on readability, premium aesthetics, and visual consistency.</li>
            </ul>
          </div>

          <div>
            <div style="display: flex; justify-content: space-between; align-items: baseline;">
              <h3 style="font-size: var(--text-base); font-weight: 600;">Responsive Website UI Design</h3>
              <span style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted);">2025 – 2026</span>
            </div>
            <ul style="margin-top: 6px; display: flex; flex-direction: column; gap: 4px; font-size: var(--text-xs); color: var(--text-secondary);">
              <li>• Designed responsive website interfaces for desktop and mobile platforms following modern UI/UX principles.</li>
            </ul>
          </div>
        </div>

        <!-- Education -->
        <div style="margin-bottom: var(--space-6);">
          <h2 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-3); letter-spacing: 0.05em;">Education</h2>
          <div style="display: flex; justify-content: space-between; align-items: baseline;">
            <div>
              <h3 style="font-size: var(--text-base); font-weight: 600;">Paavai Engineering College</h3>
              <div style="font-size: var(--text-xs); color: var(--text-secondary);">Bachelor of Technology (B.Tech) in Information Technology (CGPA: 6.9)</div>
            </div>
            <span style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted);">2021 – 2025</span>
          </div>
        </div>

        <!-- Skills Summary -->
        <div>
          <h2 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-3); letter-spacing: 0.05em;">Skills</h2>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            <span class="meta-chip">Product Design</span>
            <span class="meta-chip">UI/UX Design</span>
            <span class="meta-chip">User-Centered Design</span>
            <span class="meta-chip">Design Systems</span>
            <span class="meta-chip">Wireframing</span>
            <span class="meta-chip">Prototyping</span>
            <span class="meta-chip">Figma</span>
            <span class="meta-chip">Adobe Illustrator</span>
            <span class="meta-chip">Adobe Photoshop</span>
            <span class="meta-chip">HTML5 & CSS3</span>
            <span class="meta-chip">JavaScript</span>
            <span class="meta-chip">Git & GitHub</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach close button listener
  modal.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', closeModal);
  });
}
