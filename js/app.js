/* ==========================================================================
   WILDTRACE - Interactive Web Application Logic (Cinematic Nature-Tech Edition)
   Concept: AI-Powered Biodiversity Discovery & Conservation Platform
   ========================================================================== */

// Fallback Image URL if network or URL fails
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1511497584788-876761c119ef?q=80&w=1600&auto=format&fit=crop';

// Four Master Ecosystem Profiles (Single Source of Truth)
const ecosystemDatabase = {
  rainforest: {
    id: 'rainforest',
    title: 'Tropical Rainforest Canopy',
    biome: 'TROPICAL FOREST BIOME',
    location: 'Amazon Basin, Congo Basin, Southeast Asia',
    coordinates: '3.1600° S, 60.0300° W',
    climate: 'Warm, humid, high annual rainfall (>2,000mm/yr)',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1600&auto=format&fit=crop',
    importance: 'Produces over 20% of Earth\'s atmospheric oxygen, acts as a primary global carbon sink, and harbors over 50% of all terrestrial biodiversity.',
    threats: 'Commercial deforestation, cattle ranching, illegal timber extraction, and forest fire fragmentation.',
    conservation: 'Indigenous land sovereignty protection, real-time satellite forest canopy monitoring, and protected wildlife migration corridors.',
    species: ['Jaguars', 'Harpy Eagles', 'Emerald Tree Boas', 'Blue Morpho Butterflies', 'Poison Dart Frogs']
  },
  mountains: {
    id: 'mountains',
    title: 'Alpine Mountain Ridge',
    biome: 'HIGH-ALTITUDE ALPINE BIOME',
    location: 'Himalayas, Andes Range, Rocky Mountains, European Alps',
    coordinates: '27.9881° N, 86.9250° E',
    climate: 'Cold alpine tundra, sub-zero winters, high UV, low atmospheric pressure',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1600&auto=format&fit=crop',
    importance: 'Functions as Earth\'s natural water towers, storing snowpack and supplying freshwater river networks to over 1.9 billion downstream human populations.',
    threats: 'Glacial retreat due to global warming, open-cast mining encroachment, and alpine habitat fragmentation.',
    conservation: 'Transboundary high-altitude wildlife reserves, camera-trap anti-poaching networks, and alpine glacier protection zones.',
    species: ['Snow Leopards', 'Alpine Ibex', 'Northern Spotted Owls', 'Golden Eagles', 'Mountain Gorillas']
  },
  oceans: {
    id: 'oceans',
    title: 'Pelagic Oceans & Coral Reefs',
    biome: 'MARINE PELAGIC & BENTHIC BIOME',
    location: 'Great Barrier Reef, Coral Triangle, Pacific & Atlantic Basins',
    coordinates: '18.2871° S, 147.6992° E',
    climate: 'Tropical to polar marine waters, ocean currents, bathyal benthic zones',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop',
    importance: 'Generates 50% of global atmospheric oxygen via marine phytoplankton, cushions coastlines against storm surges, and absorbs 30% of human carbon emissions.',
    threats: 'Coral bleaching events, ocean acidification, plastic waste accumulation, and industrial bottom-trawling.',
    conservation: 'Large-scale Marine Protected Areas (MPAs), coral nursery bio-restoration, and international plastic reduction treaties.',
    species: ['Blue Whales', 'Oceanic Manta Rays', 'Ocellaris Clownfish', 'Green Sea Turtles', 'Hammerhead Sharks']
  },
  grasslands: {
    id: 'grasslands',
    title: 'Savanna Steppes & Prairies',
    biome: 'TERRESTRIAL SAVANNA & STEPPE',
    location: 'Serengeti Savanna, North American Great Plains, Eurasian Steppe',
    coordinates: '2.3333° S, 34.8333° E',
    climate: 'Semi-arid continental climate, distinct wet & dry seasons, meadow fires',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1600&auto=format&fit=crop',
    importance: 'Sustains the world\'s largest ungulate migratory herds and locks massive soil carbon deposits underground in deep perennial grass root networks.',
    threats: 'Conversion to agricultural monocultures, fence blockage of ancient migration corridors, overgrazing, and desertification.',
    conservation: 'Reopening ancient wildlife migration corridors, deep grassland root restoration, and community-managed ranch conservancies.',
    species: ['African Bush Elephants', 'Cheetahs', 'Monarch Butterflies', 'American Bison', 'Burrowing Owls']
  }
};

// Preload ecosystem photography into browser cache for instantaneous zero-delay switching
function preloadEcosystemImages() {
  Object.values(ecosystemDatabase).forEach(item => {
    const img = new Image();
    img.src = item.image;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  preloadEcosystemImages();
  initCursorGlow();
  initParticleBackground();
  initHeroParallax();
  initSectionParallax();
  initNavbarScroll();
  initMobileMenu();
  initScrollReveals();
  initEcosystemStage();
  initAISpeciesScanner();
  initAISamplePresets();
  initGlanceCounters();
  initSmoothScroll();
});

/* --------------------------------------------------------------------------
   1. Ambient Mouse-Reactive Cursor Spotlight Glow
   -------------------------------------------------------------------------- */
function initCursorGlow() {
  const cursorGlow = document.getElementById('cursor-glow');
  if (!cursorGlow) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function render() {
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    cursorGlow.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    requestAnimationFrame(render);
  }

  render();
}

/* --------------------------------------------------------------------------
   2. Cinematic Nature-Tech Canvas: Ambient Aurora Waves + Bioluminescent Spores
   -------------------------------------------------------------------------- */
function initParticleBackground() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = 40;
  const maxDistance = 150;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.radius = Math.random() * 2.2 + 0.8;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = -Math.random() * 0.4 - 0.1;
      this.alpha = Math.random() * 0.5 + 0.15;
      this.maxAlpha = this.alpha;
      this.pulseSpeed = Math.random() * 0.015 + 0.005;
      this.pulseDir = Math.random() > 0.5 ? 1 : -1;
      
      const colors = ['#10B981', '#10F9A3', '#06B6D4', '#14B8A6'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      this.alpha += this.pulseSpeed * this.pulseDir;
      if (this.alpha >= this.maxAlpha) {
        this.pulseDir = -1;
      } else if (this.alpha <= 0.08) {
        this.pulseDir = 1;
      }

      if (this.y < -10) this.y = height + 10;
      if (this.x < -10) this.x = width + 10;
      if (this.x > width + 10) this.x = -10;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 14;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Draw Slow Ambient Emerald / Cyan Aurora Light Waves
  function drawAuroraWaves() {
    const time = Date.now() * 0.0004;
    ctx.save();
    
    // Wave 1: Emerald Ambient Light Wave
    const grad1 = ctx.createLinearGradient(0, 0, width, height);
    grad1.addColorStop(0, 'rgba(16, 185, 129, 0)');
    grad1.addColorStop(0.5, 'rgba(16, 185, 129, 0.035)');
    grad1.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = grad1;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.4 + Math.sin(time) * 35);
    ctx.bezierCurveTo(width * 0.3, height * 0.25 + Math.cos(time * 0.7) * 45, width * 0.7, height * 0.55 + Math.sin(time * 0.9) * 35, width, height * 0.35);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Wave 2: Mint/Cyan Aurora Wave
    const grad2 = ctx.createLinearGradient(width, 0, 0, height);
    grad2.addColorStop(0, 'rgba(6, 182, 212, 0)');
    grad2.addColorStop(0.5, 'rgba(16, 249, 163, 0.028)');
    grad2.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = grad2;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.25 + Math.cos(time * 0.8) * 30);
    ctx.bezierCurveTo(width * 0.4, height * 0.5 + Math.sin(time * 0.6) * 40, width * 0.8, height * 0.3 + Math.cos(time * 0.7) * 30, width, height * 0.6);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawNetworkLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const lineAlpha = (1 - dist / maxDistance) * 0.09;
          ctx.save();
          ctx.globalAlpha = lineAlpha;
          ctx.strokeStyle = '#10F9A3';
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    drawAuroraWaves();
    drawNetworkLines();
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   3. Hero Mouse Parallax Effect
   -------------------------------------------------------------------------- */
function initHeroParallax() {
  const heroBgImg = document.querySelector('.hero-bg-img');
  const heroSection = document.getElementById('hero');
  if (!heroBgImg || !heroSection) return;

  heroSection.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const offsetX = (clientX / innerWidth - 0.5) * 28;
    const offsetY = (clientY / innerHeight - 0.5) * 28;
    heroBgImg.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(1.06)`;
  });
}

/* --------------------------------------------------------------------------
   4. Section Image Parallax Observer
   -------------------------------------------------------------------------- */
function initSectionParallax() {
  const parallaxWrappers = document.querySelectorAll('.intro-image-wrapper img, .cta-bg-img');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    parallaxWrappers.forEach(img => {
      const parent = img.parentElement;
      const rect = parent.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const speed = 0.05;
        const yOffset = (rect.top - window.innerHeight / 2) * speed;
        img.style.transform = `translateY(${yOffset}px) scale(1.04)`;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Sticky Navbar Glassmorphism Shift
   -------------------------------------------------------------------------- */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------------------------------
   6. Mobile Navigation Drawer Toggle
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
    const isOpen = navLinks.classList.contains('mobile-open');
    toggleBtn.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons();
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      if (toggleBtn) {
        toggleBtn.innerHTML = '<i data-lucide="menu"></i>';
        if (window.lucide) window.lucide.createIcons();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. Scroll-Triggered Reveal Observer
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

/* --------------------------------------------------------------------------
   8. Synchronous Ecosystem Stage Engine (Zero Transition Delay)
   -------------------------------------------------------------------------- */
function initEcosystemStage() {
  const tabBtns = document.querySelectorAll('.eco-tab-btn');
  const ecoBgImg = document.getElementById('eco-bg-img');
  const ecoTitle = document.getElementById('eco-title');
  const ecoBiome = document.getElementById('eco-biome-tag');
  const ecoLocation = document.getElementById('eco-location');
  const ecoClimate = document.getElementById('eco-climate');
  const ecoImportance = document.getElementById('eco-importance');
  const ecoThreats = document.getElementById('eco-threats');
  const ecoConservation = document.getElementById('eco-conservation');
  const ecoSpeciesBox = document.getElementById('eco-species-pills');

  if (!tabBtns.length || !ecoBgImg) return;

  switchEcosystemSynchronously('rainforest');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const ecoId = btn.getAttribute('data-eco');

      if (ecosystemDatabase[ecoId]) {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        switchEcosystemSynchronously(ecoId);
      }
    });
  });

  function switchEcosystemSynchronously(key) {
    const data = ecosystemDatabase[key];
    if (!data) return;

    ecoBgImg.onerror = function() { this.onerror = null; this.src = FALLBACK_IMAGE; };
    ecoBgImg.src = data.image;

    if (ecoTitle) ecoTitle.textContent = data.title;
    if (ecoBiome) ecoBiome.textContent = data.biome;
    if (ecoLocation) ecoLocation.innerHTML = `<i data-lucide="map-pin" style="color:var(--accent-gold); font-size:0.8rem;"></i> ${data.location} (${data.coordinates})`;
    if (ecoClimate) ecoClimate.textContent = data.climate;
    if (ecoImportance) ecoImportance.textContent = data.importance;
    if (ecoThreats) ecoThreats.textContent = data.threats;
    if (ecoConservation) ecoConservation.textContent = data.conservation;

    if (ecoSpeciesBox) {
      ecoSpeciesBox.innerHTML = data.species.map(name => `
        <span class="species-pill">
          <i data-lucide="leaf" style="font-size:0.75rem; color:var(--accent-mint)"></i>
          <span>${name}</span>
        </span>
      `).join('');
    }

    if (window.lucide) window.lucide.createIcons();
  }
}

/* --------------------------------------------------------------------------
   9. AI Species Identifier Simulator
   -------------------------------------------------------------------------- */
let triggerScanSequence = null;

function initAISpeciesScanner() {
  const dropzone = document.getElementById('upload-dropzone');
  const fileInput = document.getElementById('file-input');
  const uploadBtn = document.getElementById('upload-btn');
  const progressBox = document.getElementById('scan-progress-box');
  const progressBarFill = document.getElementById('progress-bar-fill');
  const scanStatusText = document.getElementById('scan-status-text');

  const previewImage = document.getElementById('species-preview-img');
  const commonNameEl = document.getElementById('preview-common-name');
  const sciNameEl = document.getElementById('preview-sci-name');
  const categoryEl = document.getElementById('preview-category');
  const habitatEl = document.getElementById('preview-habitat');
  const statusEl = document.getElementById('preview-status');
  const confidenceScoreEl = document.getElementById('preview-confidence');
  const confidenceFill = document.getElementById('preview-confidence-fill');

  if (!dropzone || !fileInput) return;

  if (uploadBtn) {
    uploadBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.click();
    });
  }

  dropzone.addEventListener('click', () => {
    fileInput.click();
  });

  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('drag-over');
    });
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('drag-over');
    });
  });

  dropzone.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleImageFile(files[0]);
    }
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleImageFile(e.target.files[0]);
    }
  });

  function handleImageFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      startScanSequence(e.target.result, null);
    };
    reader.readAsDataURL(file);
  }

  triggerScanSequence = function(imgUrl, presetData) {
    startScanSequence(imgUrl, presetData);
  };

  function startScanSequence(imgUrl, presetData) {
    dropzone.classList.add('scanning');
    progressBox.classList.add('active');
    progressBarFill.style.width = '0%';

    const steps = [
      { progress: 25, text: 'Initializing Neural Vision Engine...' },
      { progress: 55, text: 'Extracting Morphological Feature Embeddings...' },
      { progress: 85, text: 'Querying Biodiversity Taxonomy Database...' },
      { progress: 100, text: 'Taxonomy Match Identified!' }
    ];

    let currentStep = 0;

    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        const step = steps[currentStep];
        progressBarFill.style.width = `${step.progress}%`;
        scanStatusText.textContent = step.text;
        currentStep++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          completeScan(imgUrl, presetData);
        }, 450);
      }
    }, 500);
  }

  function completeScan(imgUrl, presetData) {
    dropzone.classList.remove('scanning');
    progressBox.classList.remove('active');

    if (previewImage) {
      previewImage.onerror = function() { this.onerror = null; this.src = FALLBACK_IMAGE; };
      previewImage.src = imgUrl;
    }

    const defaultPresets = [
      {
        common: 'Snow Leopard',
        scientific: 'Panthera uncia',
        category: 'Mammalia / Carnivora',
        habitat: 'Alpine Mountain Ranges',
        status: 'Vulnerable',
        confidence: '98.9%'
      },
      {
        common: 'Blue Morpho Butterfly',
        scientific: 'Morpho peleides',
        category: 'Insecta / Lepidoptera',
        habitat: 'Tropical Rainforest',
        status: 'Least Concern',
        confidence: '99.4%'
      },
      {
        common: 'Ocellaris Clownfish',
        scientific: 'Amphiprion ocellaris',
        category: 'Marine / Pomacentridae',
        habitat: 'Oceans & Coral Reefs',
        status: 'Least Concern',
        confidence: '98.7%'
      },
      {
        common: 'Resplendent Quetzal',
        scientific: 'Pharomachrus mocinno',
        category: 'Avian / Trogoniformes',
        habitat: 'Cloud Forests',
        status: 'Near Threatened',
        confidence: '99.1%'
      }
    ];

    const data = presetData || defaultPresets[Math.floor(Math.random() * defaultPresets.length)];

    if (commonNameEl) commonNameEl.textContent = data.common;
    if (sciNameEl) sciNameEl.textContent = data.scientific;
    if (categoryEl) categoryEl.textContent = data.category;
    if (habitatEl) habitatEl.textContent = data.habitat;
    if (statusEl) statusEl.textContent = data.status;
    if (confidenceScoreEl) confidenceScoreEl.textContent = data.confidence;
    if (confidenceFill) confidenceFill.style.width = data.confidence;

    const resultCard = document.querySelector('.result-preview-card');
    if (resultCard) {
      resultCard.style.transform = 'scale(1.02)';
      resultCard.style.borderColor = 'var(--accent-mint)';
      setTimeout(() => {
        resultCard.style.transform = 'scale(1)';
      }, 400);
    }
  }
}

/* --------------------------------------------------------------------------
   10. AI Scanner Sample Preset Buttons Trigger
   -------------------------------------------------------------------------- */
function initAISamplePresets() {
  const sampleBtns = document.querySelectorAll('.preset-sample-btn');
  if (sampleBtns.length === 0) return;

  sampleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const imgUrl = btn.getAttribute('data-img');
      const data = {
        common: btn.getAttribute('data-common'),
        scientific: btn.getAttribute('data-scientific'),
        category: btn.getAttribute('data-category'),
        habitat: btn.getAttribute('data-habitat'),
        status: btn.getAttribute('data-status'),
        confidence: btn.getAttribute('data-confidence')
      };

      if (triggerScanSequence) {
        triggerScanSequence(imgUrl, data);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   11. Global Biodiversity At a Glance Counter Observers
   -------------------------------------------------------------------------- */
function initGlanceCounters() {
  const glanceNumbers = document.querySelectorAll('.glance-number');
  if (glanceNumbers.length === 0) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateGlanceCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  glanceNumbers.forEach(el => observer.observe(el));

  function animateGlanceCounter(el) {
    const target = parseFloat(el.getAttribute('data-target') || '0');
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const isFloat = el.getAttribute('data-float') === 'true';

    let current = 0;
    const step = target / 40;
    const speed = 30;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      const formatted = isFloat ? current.toFixed(1) : Math.floor(current);
      el.textContent = `${prefix}${formatted}${suffix}`;
    }, speed);
  }
}

/* --------------------------------------------------------------------------
   12. Smooth Anchor Scrolling
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
