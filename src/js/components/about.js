/* ==========================================================================
   ABOUT SECTION COMPONENT
   Product Thinking, User-Centered Design, Attention to Detail, Continuous Improvement
   Apple / Linear Light Motion System
   ========================================================================== */

export function renderAbout() {
  const container = document.getElementById('about');
  if (!container) return;

  container.className = 'section';
  container.innerHTML = `
    <div class="container">
      <div class="section-header reveal-item">
        <span class="section-tag">About Me</span>
        <h2 class="section-title">Design Philosophy & Approach</h2>
        <p class="section-subtitle">Combining strategic product thinking with meticulous visual execution to build intuitive digital experiences.</p>
      </div>

      <div class="about-grid">
        <div class="about-text reveal-item" style="--stagger-delay: 0ms;">
          <p>
            I am <span>Dineshram K</span>, a Product Designer and UI/UX Designer based in Bengaluru. My work is anchored in strong <span>product thinking</span> — understanding core user needs, business goals, and interaction models before designing solutions.
          </p>
          <p>
            I prioritize <span>user-centered design</span> to ensure every interaction feels natural, purposeful, and clear. With deep <span>attention to detail</span>, I refine spatial layout grids, typographic hierarchy, and micro-interactions for a cohesive experience across all devices.
          </p>
          <p>
            Driven by <span>continuous improvement</span>, I stay curious, consistently sharpening my craft, mastering design tooling, and bridging design systems with frontend implementation.
          </p>
        </div>

        <div class="philosophy-cards">
          <div class="philosophy-card reveal-item" style="--stagger-delay: 80ms;">
            <div class="philosophy-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M2 12h20"/></svg>
              <span>Product Thinking</span>
            </div>
            <p class="philosophy-desc">Structuring information architecture and solving problem spaces before canvas execution.</p>
          </div>

          <div class="philosophy-card reveal-item" style="--stagger-delay: 160ms;">
            <div class="philosophy-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
              <span>User-Centered Design</span>
            </div>
            <p class="philosophy-desc">Focusing on intuitive usability, accessibility, and human-centered digital interactions.</p>
          </div>

          <div class="philosophy-card reveal-item" style="--stagger-delay: 240ms;">
            <div class="philosophy-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
              <span>Attention to Detail</span>
            </div>
            <p class="philosophy-desc">Obsessing over spatial grids, typographic precision, and seamless visual consistency.</p>
          </div>

          <div class="philosophy-card reveal-item" style="--stagger-delay: 320ms;">
            <div class="philosophy-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              <span>Continuous Improvement</span>
            </div>
            <p class="philosophy-desc">Evolving skills, mastering design systems, and iterating relentlessly based on feedback.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}
