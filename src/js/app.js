/* ==========================================================================
   PRODUCT DESIGNER PORTFOLIO - STANDALONE ENGINE
   Pure Vanilla JS • Works on file:// protocol and http:// servers
   Dineshram K • Product Designer Portfolio
   ========================================================================== */

(function () {
  'use strict';

  /* ==========================================================================
     01. DATA MODELS
     ========================================================================== */

  const PROJECTS_DATA = [
    {
      id: "virundhaalayaa-brand-identity",
      title: "Virundhalayaa Home Foods — Brand Identity & Large-Format Print Design",
      subtitle: "End-to-End Brand Identity, Storefront Banners & Commercial Print System",
      role: "UI/Brand Designer • Print Designer",
      timeline: "1 Month • 2026",
      category: "Brand & Large-Format Print",
      tags: ["Brand Identity", "Storefront Banner (8x3 ft)", "Tamil Typography", "Print Production", "Standee Design"],
      thumbnailImg: "./src/assets/virundhaalayaa/ads-crest.png",
      websiteUrl: "https://www.virundhalayaa.com/",
      gallery: [
        {
          title: "Main Storefront Banner (8 ft × 3 ft)",
          src: "./src/assets/virundhaalayaa/banner.png",
          caption: "Virundhaalayaa — Homemade food served with love. Gold & Emerald brand signature."
        },
        {
          title: "Handcrafted Tamil Calligraphy Logotype",
          src: "./src/assets/virundhaalayaa/logo-tamil.png",
          caption: "Custom handcrafted Tamil logotype paired with leaf monogram crest."
        },
        {
          title: "Daily Fresh Home-Cooked Menu & Service Standee",
          src: "./src/assets/virundhaalayaa/menu-card.png",
          caption: "Structured menu layout for daily meal subscribers, corporate lunch boxes, and delivery services."
        },
        {
          title: "ADS Gold Monogram Emblem",
          src: "./src/assets/virundhaalayaa/ads-crest.png",
          caption: "Gold embossed ADS emblem trademark for packaging seals, signage, and stationery."
        }
      ],
      overview: "Virundhalayaa is a cloud kitchen specializing in authentic homemade South Indian food. The client wanted a premium visual identity that would attract walk-in customers while maintaining a traditional, homely feel. The project included creating multiple large-format marketing assets installed at the physical location and preparing commercial print-ready artwork.",
      problem: "Designing for very large print sizes (8 ft × 3 ft) without quality loss, maintaining readability from a distance, balancing premium aesthetics with traditional South Indian branding, correcting Tamil text, and managing continuous client revisions while meeting strict commercial print specifications.",
      goal: "Create a storefront and promotional print system that communicates: Homemade, Fresh, Traditional, Trustworthy, and Premium, while developing a structured design workflow that simplifies revision cycles.",
      scope: [
        "Main storefront banner (8 ft × 3 ft)",
        "Side service banner",
        "Promotional standee",
        "Supporting marketing & delivery materials",
        "Commercial print-ready artwork preparation & bleed/scaling checks"
      ],
      research: [
        "Local restaurant and cloud kitchen branding benchmarks.",
        "Large-format banner readability & customer viewing distance math.",
        "Tamil typography calligraphic curves and correct rendering.",
        "Food photography placement & color psychology for appetite appeal.",
        "Key insight: Structuring menu categories (Bachelors, Senior Citizens, Events) into visual grid cards speeds up customer decision-making."
      ],
      personas: [
        { name: "Walk-in & Delivery Customer", role: "Local Diner / Event Host", goal: "Needs instant clarity on homemade food offerings, contact numbers, and daily meal options from roadside distance." }
      ],
      informationArchitecture: [
        "ADS Monogram & Tamil Calligraphy Storefront Header",
        "Target Audience Services Grid (Bachelors, Senior Citizens, Gatherings)",
        "Special Services Bar (Sunday Specials, Pre-Booking, Corporate Boxes)",
        "Ordering Contacts & Delivery Badges (Swiggy, Zomato, FSSAI)"
      ],
      wireframes: "Created layout concepts focusing on visual hierarchy, balance, and customer attention flow, ensuring high legibility from long viewing distances.",
      uiExploration: "Designed a palette representing fresh ingredients, homemade warmth, and premium quality (#FAFAF7 parchment background, #1B4332 emerald, #C5A059 gold) optimized for flex material printing.",
      finalSolution: [
        "Premium 8 ft × 3 ft Storefront Banner.",
        "Side promotional service banner & promotional standee.",
        "Print-ready production files with exact dimensions, margins, and bleed areas.",
        "High-resolution vector & raster export suite."
      ],
      outcome: [
        "Delivered stronger roadside visibility and premium brand authority.",
        "Maintained 100% brand consistency across storefront, standees, and digital apps.",
        "Achieved commercial print accuracy and full client satisfaction."
      ],
      lessonsLearned: "Professional design extends beyond visuals — combining creativity with technical precision in large-format print scaling, Tamil typography rendering, and componentized revision workflows.",
      toolsUsed: ["Adobe Illustrator", "Adobe Photoshop", "ChatGPT (Research & Copy Refinement)", "Commercial Print Production Workflow"]
    }
  ];

  const EXPLORATIONS_DATA = [
    {
      id: "bmw-m4-concept",
      title: "BMW M4 — Performance Website Concept",
      category: "UI Design • Automotive",
      description: "A high-performance landing page concept inspired by the BMW M4, emphasizing bold typography, cinematic imagery, premium composition, and immersive user experience.",
      focus: ["Hero Design", "Visual Hierarchy", "Automotive UI", "Typography"],
      image: "./src/assets/visual-explorations/bmw-m4-concept.png",
      buttonText: "View on Dribbble",
      dribbbleUrl: "https://dribbble.com/shots/26561998-BMW-M4-needs-a-Victim"
    },
    {
      id: "cartier-elegance-concept",
      title: "Cartier — Timeless Elegance UI Concept",
      category: "Luxury Brand UI",
      description: "A luxury-inspired interface concept exploring refined typography, elegant spacing, premium visual systems, and sophisticated product presentation.",
      focus: ["Luxury Design", "Editorial Layout", "Premium UI", "Product Experience"],
      image: "./src/assets/visual-explorations/cartier-concept.png",
      buttonText: "View on Dribbble",
      dribbbleUrl: "https://dribbble.com/shots/26708800-Cartier-Jewelry-Timeless-Elegance-UI-Concept"
    },
    {
      id: "bentley-redesign-concept",
      title: "Bentley — Luxury Website Redesign",
      category: "UI/UX Concept",
      description: "A modern redesign exploring immersive storytelling, premium automotive branding, responsive layouts, and high-end visual presentation.",
      focus: ["Website Redesign", "Responsive UI", "Luxury Branding", "Design Systems"],
      image: "./src/assets/visual-explorations/bentley-concept.png",
      buttonText: "View on Dribbble",
      dribbbleUrl: "https://dribbble.com/shots/26790848-Bentley-Luxury-Car-Website-Redesign"
    }
  ];

  const PROCESS_STAGES = [
    { id: "discover", step: "01", name: "Discover", summary: "Empathy, Research & Problem Space Exploration", description: "Uncovering root user motivations and business constraints through qualitative interviews, quantitative analytics, and competitive landscape audits.", artifacts: ["User Journey Maps", "Competitive Audits", "Problem Statements"] },
    { id: "define", step: "02", name: "Define", summary: "Problem Framing & Information Architecture", description: "Synthesizing research raw data into actionable problem statements, user personas, job-to-be-done frameworks, and clear structural site maps.", artifacts: ["User Personas", "Information Architecture", "Core UX Requirements"] },
    { id: "ideate", step: "03", name: "Ideate", summary: "Rapid Exploration & Concept Generation", description: "Brainstorming diverse user flow pathways, sketching paper layouts, and mapping interaction flows without getting attached to initial ideas.", artifacts: ["User Flow Diagrams", "Low-Fi Wireframe Drafts", "Layout Exploration"] },
    { id: "design", step: "04", name: "Design", summary: "Spatial Systems & High-Fidelity UI", description: "Crafting visual hierarchies based on an 8pt spatial grid, tokenized typography, high-contrast light theme color systems, and reusable UI components.", artifacts: ["Design Tokens", "High-Fidelity Screens", "Responsive Grid Specs"] },
    { id: "prototype", step: "05", name: "Prototype", summary: "Interactive Experience & Motion Logic", description: "Building click-through wireframes and high-fidelity interactive prototypes in Figma to test transition feel and complex interaction flows.", artifacts: ["Interactive Prototypes", "State Transition Maps"] },
    { id: "validate", step: "06", name: "Validate", summary: "Usability Testing & Accessibility Audits", description: "Conducting task-based usability sessions with target users, measuring task completion times, and testing accessibility compliance.", artifacts: ["Usability Reports", "Accessibility Logs"] },
    { id: "deliver", step: "07", name: "Deliver", summary: "Engineering Handoff & Quality Assurance", description: "Preparing pixel-perfect design specifications, code-ready CSS token maps, asset exports, and pairing with developers through QA build reviews.", artifacts: ["Token Specs", "Component Documentation", "SVG Assets"] }
  ];

  const SKILLS_DATA = [
    { name: "Product Design", category: "core" },
    { name: "UI/UX Design", category: "core" },
    { name: "User-Centered Design", category: "core" },
    { name: "Product Thinking", category: "core" },
    { name: "Wireframing", category: "core" },
    { name: "Design Systems", category: "systems" },
    { name: "Brand Identity", category: "core" },
    { name: "Large-Format Print Design", category: "systems" },
    { name: "Typography", category: "systems" },
    { name: "Spatial Grids", category: "systems" },
    { name: "Figma", category: "tools" },
    { name: "Adobe Illustrator", category: "tools" },
    { name: "Adobe Photoshop", category: "tools" },
    { name: "HTML", category: "code" },
    { name: "CSS", category: "code" },
    { name: "JavaScript", category: "code" }
  ];

  const SKILL_CATEGORIES = [
    { id: "all", label: "All Skills" },
    { id: "core", label: "Product & UX" },
    { id: "systems", label: "Systems & Architecture" },
    { id: "tools", label: "Design Tools" },
    { id: "code", label: "Frontend Engineering" }
  ];

  const EXPERIENCE_DATA = [
    {
      role: "Product Designer & UI/UX Designer",
      company: "Independent Practice",
      timeline: "2023–Present",
      location: "Bengaluru, Karnataka, India",
      description: "Designing thoughtful digital products, intuitive user experiences, scalable web interfaces, and cohesive visual identities.",
      achievements: [
        "Crafted brand identity systems and responsive web interfaces across culinary and digital products.",
        "Established structured design systems and multi-device UI layouts in Figma."
      ]
    }
  ];

  const EDUCATION_DATA = {
    institution: "Paavai Engineering College",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Information Technology",
    timeline: "2021–2025",
    location: "Namakkal, Tamil Nadu, India",
    highlights: [
      "Specialized in Human-Computer Interaction, Web Technologies, Software Engineering, and Data Structures.",
      "Strong technical grounding bridging frontend code execution with product design decisions."
    ]
  };

  /* ==========================================================================
     02. UTILITY & MODAL CONTROLLER
     ========================================================================== */

  let activeModal = null;
  let previousFocusedElement = null;

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    previousFocusedElement = document.activeElement;
    activeModal = modal;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('.modal-close-btn');
    if (closeBtn) closeBtn.focus();

    document.addEventListener('keydown', handleModalKeyDown);
  }

  function closeModal() {
    if (!activeModal) return;

    activeModal.classList.remove('active');
    activeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (previousFocusedElement && typeof previousFocusedElement.focus === 'function') {
      previousFocusedElement.focus();
    }

    activeModal = null;
    document.removeEventListener('keydown', handleModalKeyDown);
  }

  function handleModalKeyDown(e) {
    if (e.key === 'Escape') closeModal();
  }

  function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    toast.offsetHeight;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  function copyToClipboard(text, message) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showToast(message)).catch(() => fallbackCopy(text, message));
    } else {
      fallbackCopy(text, message);
    }
  }

  function fallbackCopy(text, message) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showToast(message);
    } catch (err) {
      showToast('Copy failed');
    }
    document.body.removeChild(textArea);
  }

  function initScrollReveals() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal-item').forEach((el) => observer.observe(el));

    const header = document.querySelector('.header');
    if (header) {
      const handleScroll = () => {
        if (window.scrollY > 40) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }
  }

  /* ==========================================================================
     03. COMPONENT RENDERERS
     ========================================================================== */

  function renderNav() {
    const header = document.createElement('header');
    header.className = 'header';
    header.innerHTML = `
      <div class="container nav-wrap">
        <a href="#hero" class="brand-logo" aria-label="Dineshram K Home">
          <img 
            src="./src/assets/dineshram-portrait.jpg" 
            alt="Dineshram K" 
            class="brand-avatar"
            onerror="this.onerror=null; this.src='./dineshram-portrait.jpg';"
          />
          <span>Dineshram K</span>
        </a>

        <!-- Animated Hamburger Button for Mobile -->
        <button class="mobile-nav-toggle" id="mobile-nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="nav-menu">
          <span class="hamburger-bar"></span>
          <span class="hamburger-bar"></span>
        </button>

        <nav id="nav-menu" class="nav-menu" aria-label="Main Navigation" aria-hidden="true">
          <a href="#about" class="nav-link">About</a>
          <a href="#projects" class="nav-link">Projects</a>
          <a href="#explorations" class="nav-link">Explorations</a>
          <a href="#process" class="nav-link">Process</a>
          <a href="#skills" class="nav-link">Skills</a>
          <a href="#experience" class="nav-link">Experience</a>
          <a href="#contact" class="nav-link">Contact</a>
        </nav>
      </div>
    `;
    document.body.prepend(header);

    let backdrop = document.getElementById('nav-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'nav-backdrop';
      backdrop.className = 'nav-backdrop';
      document.body.appendChild(backdrop);
    }

    const toggleBtn = header.querySelector('#mobile-nav-toggle');
    const navMenu = header.querySelector('#nav-menu');

    function openNav() {
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.classList.add('active');
      navMenu.classList.add('open');
      navMenu.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeNav() {
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.classList.remove('active');
      navMenu.classList.remove('open');
      navMenu.setAttribute('aria-hidden', 'true');
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
    }

    if (toggleBtn && navMenu) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navMenu.classList.contains('open');
        if (isOpen) {
          closeNav();
        } else {
          openNav();
        }
      });

      backdrop.addEventListener('click', () => {
        closeNav();
      });

      navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          closeNav();
        });
      });

      document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && !header.contains(e.target) && !backdrop.contains(e.target)) {
          closeNav();
        }
      });

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('open')) {
          closeNav();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth >= 769 && navMenu.classList.contains('open')) {
          closeNav();
        }
      }, { passive: true });
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }, { passive: true });
  }

  function renderHero() {
    const heroContainer = document.getElementById('hero');
    if (!heroContainer) return;

    heroContainer.className = 'hero-section section';
    heroContainer.innerHTML = `
      <div class="container hero-content reveal-item">
        <div class="hero-grid">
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

            <div class="stats-grid">
              <div class="stat-pill"><span class="stat-dot active"></span><span>B.Tech Information Technology (2025)</span></div>
              <div class="stat-pill"><span class="stat-dot"></span><span>Product Designer • UI/UX</span></div>
              <div class="stat-pill"><span class="stat-dot"></span><span>Based in Bengaluru</span></div>
            </div>
          </div>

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

  function renderAbout() {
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
          <div class="about-text reveal-item">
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

  function renderProjects() {
    const container = document.getElementById('projects');
    if (!container) return;

    container.className = 'section';
    container.innerHTML = `
      <div class="container">
        <div class="section-header reveal-item">
          <span class="section-tag">Selected Works</span>
          <h2 class="section-title">Featured Case Study</h2>
          <p class="section-subtitle">Deep dive into end-to-end product design, brand identity systems, and commercial print production.</p>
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
                  <div style="display: flex; gap: 8px; align-items: center;">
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

  function populateCaseStudyModal(project) {
    const modalBody = document.getElementById('case-study-modal-body');
    if (!modalBody) return;

    modalBody.innerHTML = `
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

        <div style="border-radius: var(--radius-lg); overflow: hidden; border: 1px solid var(--border-medium); background: var(--bg-surface-elevated);">
          ${project.thumbnailImg
        ? `<img src="${project.thumbnailImg}" alt="${project.title}" style="width: 100%; height: auto; max-height: 480px; object-fit: contain; background: #FAF9F6;" onerror="this.onerror=null; this.src='.${project.thumbnailImg.substring(5)}';" />`
        : project.thumbnailSvg
      }
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--space-6);">
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4);">
          <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-1);">Overview</h4>
            <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${project.overview}</p>
          </div>
          <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-1);">Production Challenges</h4>
            <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${project.problem}</p>
          </div>
        </div>

        <div style="background: var(--bg-surface-elevated); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-medium);">
          <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-1);">Primary Goal</h4>
          <p style="font-size: var(--text-base); font-weight: 500; color: var(--text-primary); line-height: 1.5; margin-bottom: var(--space-2);">${project.goal}</p>
          ${project.scope ? `
            <h5 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">Project Scope</h5>
            <ul style="display: flex; flex-direction: column; gap: 4px;">
              ${project.scope.map(s => `<li style="font-size: var(--text-xs); color: var(--text-secondary);">• ${s}</li>`).join('')}
            </ul>
          ` : ''}
        </div>

        ${project.gallery ? `
          <div>
            <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-3);">Visual Identity & Large-Format Print Assets</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4);">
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

          ${project.personas.map(persona => `
            <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: var(--space-3); margin-top: var(--space-2);">
              <div style="font-weight: 600; color: var(--text-primary); font-size: var(--text-sm);">${persona.name} — <span style="font-weight: 400; color: var(--text-muted);">${persona.role}</span></div>
              <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 4px;">"${persona.goal}"</div>
            </div>
          `).join('')}
        </div>

        <div>
          <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-2);">Information Architecture & Spacing</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-2);">
            ${project.informationArchitecture.map(ia => `
              <div style="padding: var(--space-2); background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); font-size: var(--text-xs); color: var(--text-secondary);">
                ${ia}
              </div>
            `).join('')}
          </div>
        </div>

        <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); padding: var(--space-4); border-radius: var(--radius-lg);">
          <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-1);">Layout Exploration & Typography</h3>
          <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6; margin-bottom: var(--space-2);">${project.wireframes}</p>
          <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${project.uiExploration}</p>
        </div>

        <div>
          <h3 style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-2);">Final Deliverables & Live Presence</h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-1);">
            ${project.finalSolution.map(sol => `
              <div style="padding: var(--space-3); background: var(--bg-surface-elevated); border: 1px solid var(--border-medium); border-radius: var(--radius-md); font-size: var(--text-sm); color: var(--text-primary); display: flex; align-items: center; gap: 10px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${sol}</span>
              </div>
            `).join('')}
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

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4);">
          <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">Key Outcomes</h4>
            <ul style="display: flex; flex-direction: column; gap: 6px; margin-bottom: var(--space-3);">
              ${project.outcome.map(o => `
                <li style="font-size: var(--text-xs); color: var(--text-primary); font-weight: 500;">✓ ${o}</li>
              `).join('')}
            </ul>
            ${project.toolsUsed ? `
              <h5 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: 4px;">Tools Used</h5>
              <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                ${project.toolsUsed.map(t => `<span class="meta-chip">${t}</span>`).join('')}
              </div>
            ` : ''}
          </div>
          <div style="background: var(--bg-surface); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <h4 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">Reflection & Key Takeaway</h4>
            <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.6;">${project.lessonsLearned}</p>
          </div>
        </div>

      </div>
    `;
  }

  function renderExplorations() {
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
            <a 
              href="${item.dribbbleUrl}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="exploration-card reveal-item" 
              data-exploration-id="${item.id}"
              style="--stagger-delay: ${idx * 120}ms;"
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
                    <span>${item.buttonText}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </span>
                </div>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderProcess() {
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

        <div class="process-flow reveal-item">
          ${PROCESS_STAGES.map((stage, idx) => `
            <div class="process-step ${idx === 0 ? 'active' : ''}" data-stage-id="${stage.id}">
              <div class="process-number">${stage.step}</div>
              <div class="process-name">${stage.name}</div>
            </div>
          `).join('')}
        </div>

        <div id="process-detail-wrap" class="reveal-item"></div>
      </div>
    `;

    const detailWrap = document.getElementById('process-detail-wrap');
    const steps = container.querySelectorAll('.process-step');

    function updateStageDetail(stageId) {
      const stage = PROCESS_STAGES.find(s => s.id === stageId);
      if (!stage || !detailWrap) return;

      detailWrap.innerHTML = `
        <div class="process-detail-card">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2);">
            <div style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted);">STAGE ${stage.step} OF 07</div>
            <span class="meta-chip">${stage.name} Phase</span>
          </div>
          <h3 style="font-size: var(--text-2xl); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-1);">${stage.summary}</h3>
          <p style="font-size: var(--text-base); color: var(--text-secondary); line-height: 1.6; margin-bottom: var(--space-4); max-width: 800px;">${stage.description}</p>

          <div>
            <h4 style="font-size: var(--text-xs); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-2);">Key Deliverables & Artifacts</h4>
            <div style="display: flex; flex-wrap: wrap; gap: var(--space-1);">
              ${stage.artifacts.map(art => `<span class="meta-chip" style="background: rgba(18,18,20,0.04); color: var(--text-primary);">${art}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
    }

    updateStageDetail(PROCESS_STAGES[0].id);

    steps.forEach((step) => {
      step.addEventListener('click', () => {
        steps.forEach(s => s.classList.remove('active'));
        step.classList.add('active');
        updateStageDetail(step.getAttribute('data-stage-id'));
      });
    });
  }

  function renderSkills() {
    const container = document.getElementById('skills');
    if (!container) return;

    container.className = 'section';
    container.innerHTML = `
      <div class="container">
        <div class="section-header reveal-item">
          <span class="section-tag">Capabilities</span>
          <h2 class="section-title">Skills & Tooling</h2>
          <p class="section-subtitle">Core competencies across product design, UI/UX design, design systems, and frontend technologies.</p>
        </div>

        <div class="skills-filter reveal-item">
          ${SKILL_CATEGORIES.map((cat, idx) => `
            <button class="chip ${idx === 0 ? 'active' : ''}" data-category="${cat.id}">
              ${cat.label}
            </button>
          `).join('')}
        </div>

        <div class="skills-wrapper reveal-item" id="skills-list"></div>
      </div>
    `;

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
        renderSkillsList(btn.getAttribute('data-category'));
      });
    });
  }

  function renderExperience() {
    const container = document.getElementById('experience');
    if (!container) return;

    container.className = 'section';
    container.innerHTML = `
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-8);">
          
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
                <div style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted); margin-bottom: var(--space-2);">${EDUCATION_DATA.timeline} • ${EDUCATION_DATA.location}</div>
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

  function renderContact() {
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

  function renderResumeModal() {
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
          <div style="display: flex; gap: var(--space-1);">
            <button id="download-pdf-btn" class="btn btn-primary" style="padding: 6px 14px; font-size: var(--text-xs);">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>Download Resume</span>
            </button>
            <button class="modal-close-btn" aria-label="Close modal">✕ ESC</button>
          </div>
        </div>

        <div class="modal-body" style="background: var(--bg-main); color: var(--text-primary); padding: var(--space-8);">
          <div style="border-bottom: 1px solid var(--border-medium); padding-bottom: var(--space-4); margin-bottom: var(--space-6);">
            <h1 style="font-size: var(--text-3xl); font-weight: 700; margin-bottom: 4px;">DINESHRAM K</h1>
            <div style="font-family: var(--font-mono); font-size: var(--text-sm); color: var(--text-secondary); margin-bottom: var(--space-2);">Product Designer • UI/UX Designer | Bengaluru, Karnataka, India • dinesh54321ram@gmail.com</div>
            <p style="font-size: var(--text-sm); color: var(--text-secondary); max-width: 700px; line-height: 1.6;">
              Product Designer focused on intuitive user experiences, scalable interfaces, and meaningful visual identities. Grounded in a B.Tech in Information Technology with a strong bridge between human-centered UI/UX and clean frontend architecture.
            </p>
          </div>

          <div style="margin-bottom: var(--space-6);">
            <h2 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-3); letter-spacing: 0.05em;">Featured Design Projects</h2>
            
            <div>
              <div style="display: flex; justify-content: space-between; align-items: baseline;">
                <h3 style="font-size: var(--text-base); font-weight: 600;">Virundhalayaa Home Foods — Brand Identity & Large-Format Print Design</h3>
                <span style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted);">2026</span>
              </div>
              <ul style="margin-top: 6px; display: flex; flex-direction: column; gap: 4px; font-size: var(--text-xs); color: var(--text-secondary);">
                <li>• Designed 8ft x 3ft storefront banner, side service banner, promotional standee, and commercial print artwork.</li>
                <li>• Engineered structured revision workflow, high-visibility Tamil typography, and gold/emerald brand identity.</li>
              </ul>
            </div>
          </div>

          <div style="margin-bottom: var(--space-6);">
            <h2 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-3); letter-spacing: 0.05em;">Education</h2>
            <div style="display: flex; justify-content: space-between; align-items: baseline;">
              <div>
                <h3 style="font-size: var(--text-base); font-weight: 600;">Paavai Engineering College</h3>
                <div style="font-size: var(--text-xs); color: var(--text-secondary);">Bachelor of Technology (B.Tech) — Information Technology</div>
              </div>
              <span style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted);">2021 – 2025</span>
            </div>
          </div>

          <div>
            <h2 style="font-size: var(--text-sm); font-family: var(--font-mono); color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-3); letter-spacing: 0.05em;">Core Competencies</h2>
            <div style="display: flex; flex-wrap: wrap; gap: 6px;">
              <span class="meta-chip">Product Design</span>
              <span class="meta-chip">UI/UX Design</span>
              <span class="meta-chip">User-Centered Design</span>
              <span class="meta-chip">Product Thinking</span>
              <span class="meta-chip">Brand Identity</span>
              <span class="meta-chip">Large-Format Print Design</span>
              <span class="meta-chip">Wireframing</span>
              <span class="meta-chip">Figma</span>
              <span class="meta-chip">Adobe Illustrator</span>
              <span class="meta-chip">HTML/CSS/JS</span>
            </div>
          </div>
        </div>
      </div>
    `;

    modal.querySelectorAll('.modal-close-btn').forEach(btn => btn.addEventListener('click', closeModal));

    modal.querySelector('#download-pdf-btn')?.addEventListener('click', () => {
      const element = document.createElement('a');
      const file = new Blob([`
================================================================
DINESHRAM K - CURRICULUM VITAE
Role: Product Designer • UI/UX Designer
Location: Bengaluru, Karnataka, India
Email: dinesh54321ram@gmail.com
LinkedIn: https://linkedin.com/in/dinesh-ram-8b0402250
Dribbble: https://dribbble.com/Itz_dinesh
================================================================

SUMMARY:
Product Designer focused on intuitive user experiences, scalable interfaces,
and meaningful visual identities. Grounded in a B.Tech in Information Technology (2025).

EDUCATION:
Paavai Engineering College
Bachelor of Technology (B.Tech) - Information Technology (2021 - 2025)

FEATURED PROJECTS:
1. Virundhalayaa Home Foods — Brand Identity & Large-Format Print Design (2026)
   - Storefront Banners, Standees, Tamil Typography & Commercial Print System.

CORE COMPETENCIES:
Product Thinking, User-Centered Design, UI/UX Design, Large-Format Print,
Attention to Detail, Continuous Improvement, Brand Identity, Figma, HTML, CSS, JS.
================================================================
      `], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = "Dineshram_K_Resume.txt";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    });
  }

  function initOpeningSequence(onComplete) {
    const SESSION_KEY = 'dineshram_portfolio_intro';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasSeenIntro = sessionStorage.getItem(SESSION_KEY) === 'true';

    if (prefersReducedMotion || hasSeenIntro) {
      skipIntroImmediate(onComplete);
      return;
    }

    let overlay = document.getElementById('intro-sequence');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'intro-sequence';
      overlay.className = 'intro-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-label', 'Interactive opening sequence');
      overlay.innerHTML = `
        <div class="intro-center-stage">
          <div id="intro-logo" class="intro-logo-box">
            <svg class="intro-d-monogram" width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="64" height="64" rx="16" fill="#FFFFFF" stroke="#D8D8CF" stroke-width="1.5"/>
              <path d="M22 18H34C41.1797 18 47 23.8203 47 31V33C47 40.1797 41.1797 46 34 46H22V18Z" stroke="#121214" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="22" y1="18" x2="22" y2="46" stroke="#121214" stroke-width="3.5" stroke-linecap="round"/>
            </svg>
            <div id="intro-ripple" class="intro-ripple"></div>
          </div>
        </div>

        <div id="intro-cursor" class="intro-cursor">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 3.5L18.5 13.5L12 14.5L15.5 21L12.5 22.5L9 16L5.5 19.5V3.5Z" fill="#121214" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
          </svg>
        </div>

        <div class="intro-skip-hint">Click anywhere or press <kbd>ESC</kbd> to skip</div>
      `;
      document.body.appendChild(overlay);
    }

    const logo = document.getElementById('intro-logo');
    const cursor = document.getElementById('intro-cursor');
    const ripple = document.getElementById('intro-ripple');

    let isDismissed = false;
    let timerSequence = [];

    function dismissIntro() {
      if (isDismissed) return;
      isDismissed = true;

      timerSequence.forEach(clearTimeout);

      sessionStorage.setItem(SESSION_KEY, 'true');
      overlay.classList.add('dismissed');

      setTimeout(() => {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
        document.body.classList.add('intro-complete');
        if (typeof onComplete === 'function') {
          onComplete();
        }
      }, 500);
    }

    overlay.addEventListener('click', dismissIntro);

    function handleKeyDown(e) {
      if (e.key === 'Escape' || e.key === 'Enter') {
        dismissIntro();
        window.removeEventListener('keydown', handleKeyDown);
      }
    }
    window.addEventListener('keydown', handleKeyDown);

    timerSequence.push(setTimeout(() => {
      if (logo) logo.classList.add('appear');
    }, 100));

    timerSequence.push(setTimeout(() => {
      if (cursor) {
        cursor.classList.add('visible');
        cursor.classList.add('at-logo');
      }
    }, 400));

    timerSequence.push(setTimeout(() => {
      if (logo) logo.classList.add('hovered');
    }, 1000));

    timerSequence.push(setTimeout(() => {
      if (cursor) cursor.classList.add('clicked');
      if (logo) {
        logo.classList.remove('hovered');
        logo.classList.add('clicked');
      }
      if (ripple) ripple.classList.add('active');
    }, 1150));

    timerSequence.push(setTimeout(() => {
      dismissIntro();
    }, 1300));
  }

  function skipIntroImmediate(onComplete) {
    sessionStorage.setItem('dineshram_portfolio_intro', 'true');
    const overlay = document.getElementById('intro-sequence');
    if (overlay && overlay.parentNode) {
      overlay.parentNode.removeChild(overlay);
    }
    document.body.classList.add('intro-complete');
    if (typeof onComplete === 'function') {
      onComplete();
    }
  }

  /* ==========================================================================
     04. INIT APPLICATION
     ========================================================================== */

  function initCustomCursor() {
    if (window.matchMedia('(pointer: coarse), (hover: none)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cursor = document.getElementById('custom-cursor');
    if (!cursor) {
      cursor = document.createElement('div');
      cursor.id = 'custom-cursor';
      cursor.className = 'custom-cursor';
      document.body.appendChild(cursor);
    }

    let mouseX = -100;
    let mouseY = -100;
    let cursorX = -100;
    let cursorY = -100;
    let isHovered = false;
    let isMediaHovered = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    const lerp = (start, end, factor) => start + (end - start) * factor;

    function render() {
      cursorX = lerp(cursorX, mouseX, 0.18);
      cursorY = lerp(cursorY, mouseY, 0.18);

      const scale = isHovered ? (isMediaHovered ? 'scale(1.4)' : 'scale(1.8)') : 'scale(1)';
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%) ${scale}`;

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);

    document.addEventListener('mouseover', (e) => {
      const isImage = e.target.closest('img, video, canvas, svg, picture, .project-card-image-wrap, .exploration-image-wrap, .portrait-container, .brand-avatar, [data-no-invert]');
      const isInteractive = e.target.closest('a, button, .project-card, .exploration-card, .btn, .chip, [role="button"]');

      if (isImage) {
        isMediaHovered = true;
        cursor.classList.add('cursor-no-invert');
      } else {
        isMediaHovered = false;
        cursor.classList.remove('cursor-no-invert');
      }

      if (isInteractive && !isImage) {
        isHovered = true;
        cursor.classList.add('cursor-hover');
      } else {
        isHovered = false;
        cursor.classList.remove('cursor-hover');
      }
    }, { passive: true });
  }

  function initApp() {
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

    document.querySelectorAll('.modal-overlay .modal-close-btn').forEach((btn) => {
      btn.addEventListener('click', closeModal);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
