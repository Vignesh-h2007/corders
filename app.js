/**
 * CORDERS — Smart Tech Platform Application Script
 * Features:
 * 1. Live, Looped Animated Blue Particle Canvas Engine (Scroll-Locked, Fixed Background)
 * 2. Interactive Navigation Dashboard & Mobile Menu Toggle
 * 3. Working Live Search Bar & Modal System
 * 4. "Coming Soon Tool" Interactive Countdown Modal & Toasts
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. ANIMATED & SCROLL-LOCKED BLUE PARTICLE CANVAS ENGINE
  // =========================================================================
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 130;

    // Set canvas dimensions to window viewport size
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    // Particle Class
    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * canvas.width;
        this.y = initial ? Math.random() * canvas.height : canvas.height + Math.random() * 20;
        this.radius = Math.random() * 1.8 + 0.6; // Tiny glowing points/stars (0.6px - 2.4px)
        this.speedY = -(Math.random() * 0.45 + 0.15); // Slow upward drift
        this.speedX = (Math.random() - 0.5) * 0.3; // Subtle sideways drift
        this.baseAlpha = Math.random() * 0.7 + 0.25;
        this.alpha = this.baseAlpha;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
        this.pulseAngle = Math.random() * Math.PI * 2;
        
        // Curated Blue Palette Variations
        const blues = [
          '59, 130, 246',  // #3B82F6 Bright Blue
          '96, 165, 250',  // #60A5FA Soft Sky Blue
          '147, 197, 253', // #93C5FD Glowing Light Blue
          '37, 99, 235'    // #2563EB Deep Electric Blue
        ];
        this.colorRgb = blues[Math.floor(Math.random() * blues.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Twinkle / Pulse opacity
        this.pulseAngle += this.pulseSpeed;
        this.alpha = this.baseAlpha + Math.sin(this.pulseAngle) * 0.2;
        if (this.alpha < 0.1) this.alpha = 0.1;
        if (this.alpha > 0.95) this.alpha = 0.95;

        // Wrap around boundaries
        if (this.y < -10 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset(false);
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.colorRgb}, ${this.alpha})`;
        
        // Subtle glow effect
        ctx.shadowColor = `rgba(${this.colorRgb}, 0.8)`;
        ctx.shadowBlur = this.radius * 4;
        
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow for efficiency
      }
    }

    // Initialize Particle Array
    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    // Animation Render Loop
    function animateParticles() {
      // Pitch Black Backdrop Fill (#000000)
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Render each drifting blue particle
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      requestAnimationFrame(animateParticles);
    }

    // Event Listeners
    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });

    resizeCanvas();
    initParticles();
    animateParticles();
  }

  // =========================================================================
  // 2. MOBILE NAVIGATION MENU TOGGLE
  // =========================================================================
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIcon.className = 'fa-solid fa-xmark text-base';
      } else {
        mobileMenu.classList.add('hidden');
        menuIcon.className = 'fa-solid fa-bars text-base';
      }
    });

    // Close menu when clicking mobile links
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        if (menuIcon) menuIcon.className = 'fa-solid fa-bars text-base';
      });
    });
  }

  // =========================================================================
  // 3. SEARCH BAR & MODAL FUNCTIONALITY
  // =========================================================================
  const openSearchBtn = document.getElementById('open-search-modal-btn');
  const closeSearchBtn = document.getElementById('close-search-modal');
  const searchModal = document.getElementById('search-modal');
  const modalSearchInput = document.getElementById('modal-search-input');
  const desktopSearchInput = document.getElementById('desktop-search-input');
  const mobileSearchInput = document.getElementById('mobile-search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const searchResultsContainer = document.getElementById('search-results-container');

  // Search Database
  const searchDatabase = [
    {
      title: "Stack Game (Interactive 3D)",
      category: "Games",
      description: "Play high-FPS 3D stack building block game built with Three.js.",
      link: "game.html"
    },
    {
      title: "Coming Soon Tool (AI Suite)",
      category: "Tools",
      description: "CORDERS next-gen AI micro-container execution environment.",
      link: "#coming-soon-tool-btn",
      triggerModal: true
    },
    {
      title: "Engineering Calculator",
      category: "Calculator",
      description: "Perform scientific conversions and engineering calculations.",
      link: "#calculator"
    },
    {
      title: "About the Tool (Division 01)",
      category: "Documentation",
      description: "Overview of micro-containers, AI code synthesis, and ICT hub.",
      link: "#about-tool"
    },
    {
      title: "How to Use Guide (Division 02)",
      category: "Guide",
      description: "Step-by-step user interaction guide for platform utilities.",
      link: "#how-to-use"
    },
    {
      title: "Team CORDERS Members",
      category: "Team",
      description: "Jinsion Biju, Sreehari Vijay, Abhinandu P, Vignesh H (College of Engineering Adoor).",
      link: "mailto:vigneshharikumar2007@gmail.com"
    }
  ];

  function openModal() {
    if (searchModal) {
      searchModal.classList.remove('hidden');
      if (modalSearchInput) {
        modalSearchInput.focus();
        performSearch(modalSearchInput.value);
      }
    }
  }

  function closeModal() {
    if (searchModal) {
      searchModal.classList.add('hidden');
    }
  }

  if (openSearchBtn) openSearchBtn.addEventListener('click', openModal);
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeModal);

  // Close modal when pressing ESC
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openModal();
    }
  });

  // Perform search matching
  function performSearch(query) {
    if (!searchResultsContainer) return;
    const cleanQuery = query.trim().toLowerCase();

    if (!cleanQuery) {
      searchResultsContainer.innerHTML = `
        <p class="text-zinc-500 text-sm text-center py-6">Type something to search (e.g. "Game", "Calculator", "Team")...</p>
      `;
      return;
    }

    const filtered = searchDatabase.filter(item => 
      item.title.toLowerCase().includes(cleanQuery) ||
      item.category.toLowerCase().includes(cleanQuery) ||
      item.description.toLowerCase().includes(cleanQuery)
    );

    if (filtered.length === 0) {
      searchResultsContainer.innerHTML = `
        <div class="text-center py-8">
          <i class="fa-solid fa-circle-exclamation text-zinc-500 text-2xl mb-2"></i>
          <p class="text-zinc-400 text-sm">No matching items found for "<span class="text-brandYellow">${escapeHtml(query)}</span>"</p>
        </div>
      `;
      return;
    }

    searchResultsContainer.innerHTML = filtered.map(item => `
      <a 
        href="${item.link}" 
        class="search-result-item block p-3.5 rounded-xl bg-zinc-950/80 border border-white/10 hover:border-brandYellow/50 hover:bg-zinc-800/90 transition-all group"
        ${item.triggerModal ? 'data-trigger-coming-soon="true"' : ''}
      >
        <div class="flex items-center justify-between mb-1">
          <span class="font-bold text-sm text-white group-hover:text-brandYellow transition-colors">${escapeHtml(item.title)}</span>
          <span class="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brandYellow/10 text-brandYellow border border-brandYellow/30">${escapeHtml(item.category)}</span>
        </div>
        <p class="text-xs text-zinc-400 font-light">${escapeHtml(item.description)}</p>
      </a>
    `).join('');

    // Attach click handler for results triggering coming soon modal
    document.querySelectorAll('[data-trigger-coming-soon="true"]').forEach(el => {
      el.addEventListener('click', (e) => {
        closeModal();
        openComingSoonModal();
      });
    });
  }

  if (modalSearchInput) {
    modalSearchInput.addEventListener('input', (e) => performSearch(e.target.value));
  }

  // Desktop inline search listener
  if (desktopSearchInput) {
    desktopSearchInput.addEventListener('focus', () => {
      openModal();
    });
    desktopSearchInput.addEventListener('input', (e) => {
      if (e.target.value.trim()) {
        if (searchClearBtn) searchClearBtn.classList.remove('hidden');
      } else {
        if (searchClearBtn) searchClearBtn.classList.add('hidden');
      }
    });
  }

  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('focus', () => {
      mobileMenu.classList.add('hidden');
      openModal();
    });
  }

  if (searchClearBtn && desktopSearchInput) {
    searchClearBtn.addEventListener('click', () => {
      desktopSearchInput.value = '';
      searchClearBtn.classList.add('hidden');
    });
  }

  // Utility to prevent HTML injection in search output
  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }

  // =========================================================================
  // 4. "COMING SOON TOOL" INTERACTIVE MODAL & COUNTDOWN TIMER
  // =========================================================================
  const comingSoonBtn = document.getElementById('coming-soon-tool-btn');
  const comingSoonModal = document.getElementById('coming-soon-modal');
  const closeComingSoonBtn = document.getElementById('close-coming-soon-modal');
  const notifyMeBtn = document.getElementById('notify-me-btn');

  function openComingSoonModal() {
    if (comingSoonModal) {
      comingSoonModal.classList.remove('hidden');
    }
  }

  function closeComingSoonModal() {
    if (comingSoonModal) {
      comingSoonModal.classList.add('hidden');
    }
  }

  if (comingSoonBtn) comingSoonBtn.addEventListener('click', openComingSoonModal);
  if (closeComingSoonBtn) closeComingSoonBtn.addEventListener('click', closeComingSoonModal);

  if (comingSoonModal) {
    comingSoonModal.addEventListener('click', (e) => {
      if (e.target === comingSoonModal) closeComingSoonModal();
    });
  }

  // Target Release Countdown Clock
  const targetDate = new Date(2026, 11, 31, 23, 59, 59).getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance > 0) {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      const dEl = document.getElementById('modal-days');
      const hEl = document.getElementById('modal-hours');
      const mEl = document.getElementById('modal-mins');
      const sEl = document.getElementById('modal-secs');

      if (dEl) dEl.textContent = String(days).padStart(2, '0');
      if (hEl) hEl.textContent = String(hours).padStart(2, '0');
      if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
      if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
    }
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();

  // Notify Me Toast Action
  if (notifyMeBtn) {
    notifyMeBtn.addEventListener('click', () => {
      notifyMeBtn.textContent = '✓ Subscribed For Launch Updates!';
      notifyMeBtn.classList.remove('bg-brandYellow', 'hover:bg-brandYellowHover');
      notifyMeBtn.classList.add('bg-green-500', 'text-white');
      setTimeout(() => {
        closeComingSoonModal();
        notifyMeBtn.textContent = 'Notify Me On Launch';
        notifyMeBtn.classList.remove('bg-green-500', 'text-white');
        notifyMeBtn.classList.add('bg-brandYellow');
      }, 2000);
    });
  }

  // Preview Tool Triggers
  const toolTriggers = document.querySelectorAll('.tool-preview-trigger');
  toolTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      openComingSoonModal();
    });
  });

});
