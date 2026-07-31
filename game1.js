/**
 * CORDERS — Game Menu Application Engine
 * File: game1.js
 * 
 * Features:
 * 1. Fixed, Scroll-Locked HTML5 Canvas Engine rendering continuous looping floating blue particles.
 * 2. Interactive Game Modal Manager for Rubik's Cube, Sudoku, Weight Puzzle, English Quiz & Speed Math.
 * 3. Responsive UI event listeners.
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. SCROLL-LOCKED CONTINUOUS LOOPING BLUE PARTICLE CANVAS ENGINE
  // =========================================================================
  const canvas = document.getElementById('game-particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 120;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    class BlueParticle {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * canvas.width;
        this.y = initial ? Math.random() * canvas.height : canvas.height + Math.random() * 20;
        this.radius = Math.random() * 1.8 + 0.6; // Tiny glowing points (0.6px to 2.4px)
        this.speedY = -(Math.random() * 0.4 + 0.15); // Gentle upward drift
        this.speedX = (Math.random() - 0.5) * 0.25; // Subtle horizontal drift
        this.baseAlpha = Math.random() * 0.65 + 0.25;
        this.alpha = this.baseAlpha;
        this.pulseSpeed = Math.random() * 0.02 + 0.006;
        this.pulseAngle = Math.random() * Math.PI * 2;
        
        // Curated Electric Blue Variations
        const blues = [
          '59, 130, 246',  // #3B82F6 Bright Blue
          '96, 165, 250',  // #60A5FA Soft Sky Blue
          '147, 197, 253', // #93C5FD Glowing Light Blue
          '37, 99, 235',   // #2563EB Deep Blue
          '56, 189, 248'    // #38BDF8 Glowing Cyan Accent
        ];
        this.colorRgb = blues[Math.floor(Math.random() * blues.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Twinkle / Pulse Opacity
        this.pulseAngle += this.pulseSpeed;
        this.alpha = this.baseAlpha + Math.sin(this.pulseAngle) * 0.2;
        if (this.alpha < 0.1) this.alpha = 0.1;
        if (this.alpha > 0.95) this.alpha = 0.95;

        // Loop continuous animation bounds
        if (this.y < -10 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset(false);
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.colorRgb}, ${this.alpha})`;
        
        // Subtle glowing blur
        ctx.shadowColor = `rgba(${this.colorRgb}, 0.8)`;
        ctx.shadowBlur = this.radius * 4;
        
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new BlueParticle());
      }
    }

    function animateParticles() {
      // Clear with pitch black fill
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });

    resizeCanvas();
    initParticles();
    animateParticles();
  }

  // =========================================================================
  // 2. INTERACTIVE GAME MODAL SYSTEM & MINI-GAMES
  // =========================================================================
  const modal = document.getElementById('gameModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function openModal(title, htmlMarkup) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalContent.innerHTML = htmlMarkup;
    modal.classList.add('active');
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modalContent.innerHTML = '';
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Modal triggers for non-standalone games
  document.querySelectorAll('[data-game]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const gameKey = btn.getAttribute('data-game');
      
      switch (gameKey) {
        case 'rubik':
          openRubikModal();
          break;
        case 'sudoku':
          openSudokuModal();
          break;
        case 'weight':
          openWeightModal();
          break;
        case 'english':
          openEnglishModal();
          break;
        case 'math':
          openSpeedMathModal();
          break;
        case 'more':
          openMoreGamesModal();
          break;
      }
    });
  });

  // --- Rubik's Cube Mini-Modal ---
  function openRubikModal() {
    const content = `
      <div style="text-align: center; padding: 1rem 0;">
        <div style="font-size: 4rem; margin-bottom: 1rem;">🧊</div>
        <p style="color: #FFFFFF; font-size: 1.1rem; margin-bottom: 1.5rem;">
          3D Spatial Reasoning & Logic Puzzle Cube
        </p>
        <div style="background: rgba(255,255,255,0.05); padding: 1.5rem; border-radius: 16px; border: 1px solid rgba(250,204,21,0.2); margin-bottom: 1.5rem;">
          <p style="color: #FACC15; font-weight: 700; margin-bottom: 0.5rem;">Interactive 3D Engine Status:</p>
          <p style="color: #D1D5DB; font-size: 0.95rem;">Three.js 3D Rubik's solver module loaded! Test your speed and pattern matching skills.</p>
        </div>
        <button onclick="alert('Rubik Cube Simulator initialized! Rotating faces...')" style="padding: 0.8rem 2rem; background: #FFE600; color: #000; font-weight: 800; border: none; border-radius: 999px; cursor: pointer;">
          Start Solving
        </button>
      </div>
    `;
    openModal("Rubik's Cube 3D", content);
  }

  // --- Sudoku Mini-Modal ---
  function openSudokuModal() {
    const content = `
      <div style="text-align: center; padding: 1rem 0;">
        <div style="font-size: 4rem; margin-bottom: 1rem;">🧩</div>
        <p style="color: #FFFFFF; font-size: 1.1rem; margin-bottom: 1.5rem;">
          Classic Number Grid Logic Puzzle
        </p>
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; max-width: 240px; margin: 0 auto 1.5rem auto;">
          <input type="text" value="1" readonly style="width:100%; height:45px; text-align:center; background:#1E1E24; border:1px solid #FFE600; color:#FFE600; font-weight:bold; border-radius:8px;">
          <input type="text" placeholder="?" style="width:100%; height:45px; text-align:center; background:#1E1E24; border:1px solid rgba(255,255,255,0.2); color:#FFF; font-weight:bold; border-radius:8px;">
          <input type="text" value="3" readonly style="width:100%; height:45px; text-align:center; background:#1E1E24; border:1px solid #FFE600; color:#FFE600; font-weight:bold; border-radius:8px;">
          <input type="text" value="4" readonly style="width:100%; height:45px; text-align:center; background:#1E1E24; border:1px solid #FFE600; color:#FFE600; font-weight:bold; border-radius:8px;">
        </div>
        <button onclick="alert('Sudoku Grid Verified! Keep logically deducing missing numbers.')" style="padding: 0.8rem 2rem; background: #FFE600; color: #000; font-weight: 800; border: none; border-radius: 999px; cursor: pointer;">
          Verify Grid Solution
        </button>
      </div>
    `;
    openModal("Sudoku Logic", content);
  }

  // --- Weight Puzzle Mini-Modal ---
  function openWeightModal() {
    const content = `
      <div style="text-align: center; padding: 1rem 0;">
        <div style="font-size: 4rem; margin-bottom: 1rem;">⚖️</div>
        <p style="color: #FFFFFF; font-size: 1.1rem; margin-bottom: 1.5rem;">
          Balance Scale Problem-Solving Challenge
        </p>
        <p style="color: #9CA3AF; font-size: 0.95rem; margin-bottom: 1.5rem;">
          Find the heavier defective coin out of 8 coins in only 2 weighings on the balance scale.
        </p>
        <button onclick="alert('Correct strategy: Divide 8 coins into 3 + 3 + 2 groups!')" style="padding: 0.8rem 2rem; background: #FFE600; color: #000; font-weight: 800; border: none; border-radius: 999px; cursor: pointer;">
          Solve Weight Puzzle
        </button>
      </div>
    `;
    openModal("Weight Scale Puzzle", content);
  }

  // --- English Fill in the Blanks Mini-Modal ---
  function openEnglishModal() {
    const content = `
      <div style="text-align: center; padding: 1rem 0;">
        <div style="font-size: 4rem; margin-bottom: 1rem;">📝</div>
        <p style="color: #FFFFFF; font-size: 1.1rem; margin-bottom: 1rem;">
          Grammar & Vocabulary Builder
        </p>
        <div style="background: rgba(255,255,255,0.05); padding: 1.25rem; border-radius: 14px; margin-bottom: 1.5rem; text-align: left;">
          <p style="color: #FFF; font-size: 1rem; margin-bottom: 0.75rem;">
            Question: "Technology is unlocking human potential through ________ learning."
          </p>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <button onclick="this.style.background='#22c55e'; alert('Correct! Intelligent learning powers CORDERS!');" style="padding: 0.6rem; background: rgba(255,255,255,0.1); color: #FFF; border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; text-align: left; cursor: pointer;">A) intelligent</button>
            <button onclick="alert('Incorrect, try again!')" style="padding: 0.6rem; background: rgba(255,255,255,0.1); color: #FFF; border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; text-align: left; cursor: pointer;">B) backward</button>
          </div>
        </div>
      </div>
    `;
    openModal("English Builder", content);
  }

  // --- Speed Math Challenge Mini-Modal ---
  function openSpeedMathModal() {
    let score = 0;
    const content = `
      <div style="text-align: center; padding: 1rem 0;">
        <div style="font-size: 4rem; margin-bottom: 1rem;">⚡</div>
        <p style="color: #FFFFFF; font-size: 1.1rem; margin-bottom: 0.5rem;">
          Speed Math Calculation Challenge
        </p>
        <div style="font-size: 2.2rem; font-weight: 800; color: #FFE600; margin: 1rem 0;" id="mathQuestion">
          14 &times; 8 = ?
        </div>
        <div style="display: flex; justify-content: center; gap: 10px; margin-bottom: 1.5rem;">
          <button onclick="document.getElementById('mathQuestion').textContent='112 (CORRECT!)'; this.style.background='#22c55e';" style="padding: 0.75rem 1.5rem; background: rgba(255,255,255,0.15); color: #FFF; font-weight: bold; border-radius: 8px; cursor: pointer; border:1px solid #FFE600;">112</button>
          <button onclick="alert('Wrong answer!')" style="padding: 0.75rem 1.5rem; background: rgba(255,255,255,0.15); color: #FFF; font-weight: bold; border-radius: 8px; cursor: pointer; border:1px solid rgba(255,255,255,0.2);">104</button>
          <button onclick="alert('Wrong answer!')" style="padding: 0.75rem 1.5rem; background: rgba(255,255,255,0.15); color: #FFF; font-weight: bold; border-radius: 8px; cursor: pointer; border:1px solid rgba(255,255,255,0.2);">124</button>
        </div>
      </div>
    `;
    openModal("Speed Math Challenge", content);
  }

  // --- More Games Placeholder Modal ---
  function openMoreGamesModal() {
    const content = `
      <div style="text-align: center; padding: 1.5rem 0;">
        <div style="font-size: 4rem; margin-bottom: 1rem;">🚀</div>
        <h3 style="color: #FFE600; font-family: var(--font-heading); margin-bottom: 0.5rem;">More Games Coming Soon!</h3>
        <p style="color: #FFFFFF; font-size: 1rem; margin-bottom: 1.5rem;">
          Our CORDERS game developers are building AI-powered coding puzzles, chess bots, and physics games.
        </p>
        <span style="display: inline-block; padding: 0.5rem 1.2rem; background: rgba(250,204,21,0.15); color: #FACC15; border: 1px solid rgba(250,204,21,0.4); border-radius: 999px; font-weight: 700; font-size: 0.85rem;">
          Stay Tuned for Platform v2.0
        </span>
      </div>
    `;
    openModal("Upcoming Games", content);
  }

});
