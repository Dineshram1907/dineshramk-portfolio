/* ==========================================================================
   NAVIGATION COMPONENT
   Desktop Horizontal + Mobile Animated Hamburger & Accessible Slide-In Drawer
   ========================================================================== */

export function renderNav() {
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

    // Close when clicking any nav link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        closeNav();
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !header.contains(e.target) && !backdrop.contains(e.target)) {
        closeNav();
      }
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeNav();
      }
    });

    // Close on desktop resize
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 769 && navMenu.classList.contains('open')) {
        closeNav();
      }
    }, { passive: true });
  }

  // Active section observer for navigation links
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
