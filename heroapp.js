/**
 * CORDERS — Apple-Style Interactive 3D Scroll Hero Engine
 * File: heroapp.js
 * 
 * Features:
 * - Preloads 300 high-definition frames from public/image/herosection/
 * - Responsive Canvas renderer with high-DPI scaling & object-fit math
 * - Scroll-synced frame sequence playback (0% -> 100% scroll depth)
 * - 4 Scroll-triggered floating text phases (Top-Left, Bottom-Left, Top-Right, Bottom-Right)
 * - Smooth transition to End Section yellow button CTA linking to index.html
 */

document.addEventListener('DOMContentLoaded', () => {

  // Configuration
  const TOTAL_FRAMES = 300;
  const FRAME_DIRECTORY = 'public/image/herosection';
  
  // Element References
  const canvas = document.getElementById('heroSequenceCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const heroTrack = document.getElementById('heroTrack');
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderText = document.getElementById('preloaderText');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  // Text Phase Elements
  const phase1 = document.getElementById('phase1');
  const phase2 = document.getElementById('phase2');
  const phase3 = document.getElementById('phase3');
  const phase4 = document.getElementById('phase4');

  // Image Cache Array
  const images = [];
  let loadedImagesCount = 0;
  let currentFrameIndex = 1;
  let isTicking = false;

  // Format frame filename: ezgif-frame-001.png ... ezgif-frame-300.png
  function getFramePath(index) {
    const paddedIndex = String(index).padStart(3, '0');
    return `${FRAME_DIRECTORY}/ezgif-frame-${paddedIndex}.png`;
  }

  // Set Canvas Dimensions and Handle Retina Displays
  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.scale(dpr, dpr);
    
    // Re-render current frame after resize
    renderFrame(currentFrameIndex);
  }

  // Draw image to canvas using aspect-ratio object-fit "contain/cover" logic
  function renderFrame(index) {
    if (!canvas || !ctx) return;
    const img = images[index - 1];
    
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Clear Canvas
    ctx.clearRect(0, 0, viewportWidth, viewportHeight);

    // Calculate aspect ratios for responsive scaling
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const viewportRatio = viewportWidth / viewportHeight;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (viewportRatio > imgRatio) {
      // Viewport is wider than image aspect ratio
      drawWidth = viewportWidth;
      drawHeight = viewportWidth / imgRatio;
      offsetX = 0;
      offsetY = (viewportHeight - drawHeight) / 2;
    } else {
      // Viewport is taller than image aspect ratio
      drawHeight = viewportHeight;
      drawWidth = viewportHeight * imgRatio;
      offsetX = (viewportWidth - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }

  // Image Preloader
  function preloadImages() {
    let hasFinished = false;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      
      img.onload = () => {
        loadedImagesCount++;
        const percent = Math.floor((loadedImagesCount / TOTAL_FRAMES) * 100);
        
        if (preloaderBar) preloaderBar.style.width = `${percent}%`;
        if (preloaderText) preloaderText.textContent = `Loading 3D Experience (${percent}%)...`;

        // Render first frame immediately once available
        if (i === 1) {
          renderFrame(1);
        }

        if (loadedImagesCount >= TOTAL_FRAMES && !hasFinished) {
          hasFinished = true;
          onPreloadComplete();
        }
      };

      img.onerror = () => {
        // Fallback for missing frame
        loadedImagesCount++;
        if (loadedImagesCount >= TOTAL_FRAMES && !hasFinished) {
          hasFinished = true;
          onPreloadComplete();
        }
      };

      images.push(img);
    }
  }

  // Triggered when all 300 frames are preloaded
  function onPreloadComplete() {
    setTimeout(() => {
      if (preloader) preloader.classList.add('hidden');
      resizeCanvas();
      updateScrollAnimation();
    }, 400);
  }

  // Scroll Progress Calculation & Animation Update
  function updateScrollAnimation() {
    if (!heroTrack) return;

    const rect = heroTrack.getBoundingClientRect();
    const trackHeight = heroTrack.offsetHeight;
    const viewportHeight = window.innerHeight;

    // Total distance user can scroll inside the hero track
    const maxScroll = trackHeight - viewportHeight;
    const currentScroll = -rect.top; // Positive as user scrolls down

    // Normalized progress (0 to 1)
    let progress = currentScroll / maxScroll;
    progress = Math.max(0, Math.min(1, progress));

    // Calculate corresponding frame index (1 to 300)
    const frameIndex = Math.min(TOTAL_FRAMES, Math.max(1, Math.floor(progress * (TOTAL_FRAMES - 1)) + 1));

    if (frameIndex !== currentFrameIndex) {
      currentFrameIndex = frameIndex;
      renderFrame(currentFrameIndex);
    }

    // Handle Floating Scroll Text Phases (Top-Left, Bottom-Left, Top-Right, Bottom-Right)
    updateTextPhases(progress);
  }

  // Phase Opacity & Animation Trigger Logic
  function updateTextPhases(progress) {
    // Phase 1: Top-Left (CORDERS Intro) [0% -> 22%]
    if (progress >= 0.00 && progress <= 0.22) {
      phase1?.classList.add('active');
    } else {
      phase1?.classList.remove('active');
    }

    // Phase 2: Bottom-Left (Next-Gen Learning) [0.25% -> 0.47%]
    if (progress >= 0.25 && progress <= 0.47) {
      phase2?.classList.add('active');
    } else {
      phase2?.classList.remove('active');
    }

    // Phase 3: Top-Right (Instant Access & Smart ICT) [0.50% -> 0.72%]
    if (progress >= 0.50 && progress <= 0.72) {
      phase3?.classList.add('active');
    } else {
      phase3?.classList.remove('active');
    }

    // Phase 4: Bottom-Right (Empowerment / Knowledge Super-Power) [0.75% -> 0.94%]
    if (progress >= 0.75 && progress <= 0.94) {
      phase4?.classList.add('active');
    } else {
      phase4?.classList.remove('active');
    }
  }

  // Optimized Scroll Event Listener using RequestAnimationFrame
  window.addEventListener('scroll', () => {
    if (!isTicking) {
      requestAnimationFrame(() => {
        updateScrollAnimation();
        isTicking = false;
      });
      isTicking = true;
    }
  });

  // Responsive Window Resize Handler
  window.addEventListener('resize', () => {
    resizeCanvas();
    updateScrollAnimation();
  });

  // Mobile Hamburger Toggle
  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });
  }

  // Initialize App
  resizeCanvas();
  preloadImages();

});
