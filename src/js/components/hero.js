/* ==========================================================================
   HERO COMPONENT
   Dineshram K • Product Designer
   Apple / Linear Light Motion System
   ========================================================================== */

export function renderHero() {
  const heroContainer = document.getElementById('hero');
  if (!heroContainer) return;

  heroContainer.className = 'hero-section section';
  heroContainer.innerHTML = `
    <div class="container hero-content">
      <div class="hero-grid">
        <!-- Hero Text & CTAs -->
        <div>
          <span class="section-tag" style="margin-bottom: var(--space-2);">Dineshram K • Portfolio</span>
          
          <h1 class="hero-headline">
            <span class="hero-headline-line" style="--line-index: 0;">Designing thoughtful</span>
            <span class="hero-headline-line" style="--line-index: 1;">digital products.</span>
          </h1>

          <p class="hero-subheadline">
            Product Designer focused on intuitive user experiences, scalable interfaces, and meaningful visual identities.
          </p>

          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary">
              <span>View Projects</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
            <a 
              href="./resume.pdf" 
              download="Dineshram_K_Product_Designer_Resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              id="download-resume" 
              class="btn btn-secondary resume-btn"
              aria-label="Download Dineshram K Product Designer Resume PDF"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="resume-icon"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>Download Resume</span>
            </a>
          </div>

          <!-- Small Introduction Badges -->
          <div class="stats-grid">
            <div class="stat-pill">
              <span class="stat-dot active"></span>
              <span>B.Tech Information Technology (2025)</span>
            </div>
            <div class="stat-pill">
              <span class="stat-dot"></span>
              <span>Product Designer • UI/UX</span>
            </div>
            <div class="stat-pill">
              <span class="stat-dot"></span>
              <span>Based in Bengaluru</span>
            </div>
          </div>
        </div>

        <!-- Professional Portrait Photo -->
        <div class="portrait-container">
          <img 
            src="./src/assets/dineshram-portrait.jpg" 
            alt="Dineshram K — Product Designer" 
            class="desaturated-portrait"
            loading="eager"
            onerror="this.onerror=null; this.src='./dineshram-portrait.jpg';"
          />
        </div>
      </div>
    </div>
  `;
}
