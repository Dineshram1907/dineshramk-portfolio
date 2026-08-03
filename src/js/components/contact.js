/* ==========================================================================
   MINIMAL CONTACT & FOOTER COMPONENT
   ========================================================================== */

export function renderContact() {
  const container = document.getElementById('contact');
  if (!container) return;

  const email = "dinesh54321ram@gmail.com";
  const mailtoUrl = `mailto:${email}?subject=Hello%20Dineshram&body=Hi%20Dineshram%2C%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20connect.%0A%0ARegards%2C`;

  container.className = 'section';
  container.innerHTML = `
    <div class="container">
      <div class="contact-box reveal-item">
        <span class="section-tag">Let's Connect</span>
        <h2 class="section-title" style="font-size: clamp(2rem, 4vw, 3rem);">Have a project or opportunity?</h2>
        <p class="section-subtitle">Currently open to Product Design & UI/UX Design opportunities based in Bengaluru or remote.</p>

        <a href="${mailtoUrl}" class="contact-email" title="Send email to Dineshram" target="_blank" rel="noopener noreferrer">
          <span>${email}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        </a>

        <div style="display: flex; gap: var(--space-2); margin-top: var(--space-2); flex-wrap: wrap; justify-content: center;">
          <a href="https://linkedin.com/in/dinesh-ram-8b0402250" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="font-size: var(--text-xs);">
            <span>LinkedIn</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
          </a>
          <a href="https://dribbble.com/Itz_dinesh" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="font-size: var(--text-xs);">
            <span>Dribbble</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
          </a>
          <a 
            href="./resume.pdf" 
            download="Dineshram_K_Product_Designer_Resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            id="download-resume-contact" 
            class="btn btn-secondary resume-btn" 
            style="font-size: var(--text-xs);"
            aria-label="Download Dineshram K Product Designer Resume PDF"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="resume-icon"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      <footer class="footer-bar">
        <div>© ${new Date().getFullYear()} Dineshram K • Product Designer • Bengaluru</div>
        <div>Designed & Built with spatial grid systems</div>
      </footer>
    </div>
  `;
}
