/* ======== 1. RANDOM FONT TITLE ======== */
const fonts = [
  'Poppins, sans-serif',
  'Roboto, sans-serif',
  'Lato, sans-serif',
  'Montserrat, sans-serif',
  'Open Sans, sans-serif',
  'Raleway, sans-serif',
  'Quicksand, sans-serif',
  'Lora, serif',
  'Playfair Display, serif',
  'Source Sans Pro, sans-serif',
  'Nunito, sans-serif',
  'Merriweather, serif'
];
const titleLetters = document.getElementById("title").innerText.split('');

document.getElementById("title").innerHTML = titleLetters.map(l => `<span class="title-letter">${l}</span>`).join('');
setInterval(() => {
  document.querySelectorAll('.title-letter').forEach(span => {
    span.style.fontFamily = fonts[Math.floor(Math.random() * fonts.length)];
  });
  console.log('Title font changed');
}, 400);

/* ======== 2. TYPING SUBTITLE ======== */
const subtitle = "IoT Engineer • Problem Solver • 48-hour Hacker";
let i = 0;
function typeSub() {
  if (i < subtitle.length) {
    document.getElementById("subtitle").textContent += subtitle.charAt(i++);
    setTimeout(typeSub, 60);
  }
}
typeSub();

/* ======== 3. STAR-LIKE PARTICLES ======== */
const starCanvas = document.createElement('canvas');
starCanvas.id = 'particle-canvas';
document.body.appendChild(starCanvas);
starCanvas.style.position = "fixed";
starCanvas.style.top = "0";
starCanvas.style.left = "0";
starCanvas.style.pointerEvents = "none";
starCanvas.style.zIndex = "-1";
function resizeStarCanvas() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeStarCanvas);
resizeStarCanvas();
const starCtx = starCanvas.getContext('2d');
if (!starCtx) {
  console.error('Failed to initialize 2D context for star canvas');
} else {
  console.log('Star canvas initialized: 2D context available');
}

const starTypes = ['circle', 'glow'];
const starColors = ['rgba(255, 255, 255, OPACITY)', 'rgba(0, 255, 255, OPACITY)', 'rgba(139, 92, 246, OPACITY)'];
const stars = [];
for (let i = 0; i < 200; i++) {
  stars.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.5 + 0.5,
    type: starTypes[Math.floor(Math.random() * starTypes.length)],
    color: starColors[Math.floor(Math.random() * starTypes.length)],
    baseOpacity: Math.random() * 0.4 + 0.3,
    twinkleSpeed: Math.random() * 0.03 + 0.01,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    glowRadius: Math.random() * 5 + 3,
    baseScale: 1,
    scrollBoost: 0,
    scrollSensitivity: Math.random() * 0.1 + 0.05
  });
}
console.log('2D Stars added:', stars.length);

let mouseX = 0, mouseY = 0;
let lastScrollY = window.scrollY;
let scrollVelocity = 0;
let lastScrollTime = Date.now();
window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  const currentTime = Date.now();
  const timeDelta = (currentTime - lastScrollTime) / 1000;
  scrollVelocity = (currentScrollY - lastScrollY) * 0.1;
  lastScrollY = currentScrollY;
  lastScrollTime = currentTime;

  stars.forEach(star => {
    star.scrollBoost = Math.min(0.3, Math.abs(scrollVelocity) * star.scrollSensitivity);
    setTimeout(() => {
      star.scrollBoost = 0;
    }, 300);
  });
});

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateBackground() {
  // 2D Stars
  if (starCtx) {
    starCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    stars.forEach(star => {
      star.x += star.vx;
      star.y += star.vy + scrollVelocity * star.scrollSensitivity;
      if (star.x < 0 || star.x > window.innerWidth) star.vx *= -1;
      if (star.y < 0 || star.y > window.innerHeight) star.vy *= -1;
      
      const opacity = star.baseOpacity + Math.sin(Date.now() * star.twinkleSpeed) * 0.15 + star.scrollBoost;
      star.baseScale = 1 + Math.sin(Date.now() * star.twinkleSpeed) * 0.2 + star.scrollBoost;
      starCtx.fillStyle = star.color.replace('OPACITY', Math.max(0.2, Math.min(1.0, opacity)));

      if (star.type === 'circle') {
        starCtx.beginPath();
        starCtx.arc(star.x, star.y, star.r * star.baseScale, 0, 2 * Math.PI);
        starCtx.fill();
      } else if (star.type === 'glow') {
        const gradient = starCtx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.glowRadius * star.baseScale);
        gradient.addColorStop(0, star.color.replace('OPACITY', opacity));
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        starCtx.beginPath();
        starCtx.arc(star.x, star.y, star.glowRadius * star.baseScale, 0, 2 * Math.PI);
        starCtx.fillStyle = gradient;
        starCtx.fill();
      }

      // 2D Constellation lines
      const distance = Math.hypot(star.x - mouseX, star.y - mouseY);
      if (distance < 200) {
        const lineOpacity = 0.7 * (1 - distance / 200);
        starCtx.beginPath();
        starCtx.moveTo(mouseX, mouseY);
        starCtx.lineTo(star.x, star.y);
        starCtx.strokeStyle = `rgba(0, 255, 255, ${lineOpacity})`;
        starCtx.lineWidth = 0.5;
        starCtx.stroke();
      }
    });
  } else {
    console.warn('Star rendering skipped: 2D context unavailable');
  }
  requestAnimationFrame(animateBackground);
}
animateBackground();

/* ======== 4. CURSOR TRAIL ======== */
const shapes2D = ['square', 'triangle', 'hexagon'];
window.addEventListener('mousemove', (e) => {
  try {
    const trail = document.createElement('div');
    trail.className = `cursor-trail ${shapes2D[Math.floor(Math.random() * shapes2D.length)]}`;
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    document.body.appendChild(trail);
    console.log('Cursor trail created:', trail.className);
    if (typeof gsap !== 'undefined') {
      gsap.to(trail, {
        scale: 0.2,
        opacity: 0.9,
        rotation: 360,
        duration: 1.2,
        ease: 'power3.out',
        transformOrigin: 'center center',
        onComplete: () => {
          trail.remove();
          console.log('Cursor trail removed');
        }
      });
    } else {
      console.error('GSAP not loaded, cursor trail animation skipped');
      trail.remove();
    }
  } catch (error) {
    console.error('Cursor trail error:', error);
  }
});

/* ======== 5. CLICK HOLOGRAM ANIMATION ======== */
const hologramShapes = ['square'];
window.addEventListener('mousedown', (e) => {
  if (e.button === 0) { // Left click only
    try {
      const hologram = document.createElement('div');
      const shape = hologramShapes[Math.floor(Math.random() * hologramShapes.length)];
      hologram.className = `hologram ${shape}`;
      hologram.style.left = e.clientX + 'px';
      hologram.style.top = e.clientY + 'px';
      document.body.appendChild(hologram);
      console.log('Hologram created:', hologram.className);
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(hologram, {
          scale: 0,
          opacity: 0.9,
          width: 0,
          height: 0
        }, {
          scale: 1,
          opacity: 0.5,
          width: 100, // Changed to 70px
          height: 100, // Changed to 70px
          duration: 0.9,
          ease: 'power2.out',
          transformOrigin: 'center center',
          onComplete: () => {
            hologram.remove();
            console.log('Hologram removed:', shape);
          }
        });
      } else {
        console.error('GSAP not loaded, hologram animation skipped');
        hologram.remove();
      }
    } catch (error) {
      console.error('Hologram animation error:', error);
    }
  }
});

/* ======== 6. ICON STYLE VERIFICATION ======== */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.skill-block img.icon-img.kotlin-color').forEach(icon => {
    console.log('Kotlin icon detected:', icon.className, 'filter:', getComputedStyle(icon).filter);
  });
  document.querySelectorAll('.skill-block i').forEach(icon => {
    console.log('Font Awesome icon detected:', icon.className, 'color:', getComputedStyle(icon).color);
  });
});

/* ======== 7. SECTION TRANSITIONS ======== */
document.querySelectorAll('section').forEach(section => {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.from(section, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  } else {
    console.warn('GSAP or ScrollTrigger not loaded, skipping section transitions');
  }
});

/* ======== 8. THEME TOGGLE PARTICLES ======== */
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  document.getElementById("theme-toggle").querySelector("i").className =
    document.body.classList.contains("light-theme") ? "fas fa-sun" : "fas fa-moon";
  
  if (typeof gsap !== 'undefined') {
    for (let i = 0; i < 10; i++) {
      const particle = document.createElement('div');
      particle.className = 'cursor-trail square';
      particle.style.left = `${window.innerWidth - 60}px`;
      particle.style.top = '30px';
      document.body.appendChild(particle);
      gsap.to(particle, {
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 200,
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        overwrite: true,
        onComplete: () => particle.remove()
      });
    }
  } else {
    console.warn('GSAP not loaded, skipping theme toggle particles');
  }
});

/* ======== 9. SCROLL PROGRESS & NAV ======== */
window.addEventListener("scroll", () => {
  const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
  document.getElementById("scroll-progress").style.width = `${pct * 100}%`;

  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 70) current = sec.id;
  });
  navLinks.forEach(link => link.classList.toggle("active", link.hash.slice(1) === current));
});

/* ======== 10. SECTION HOVER ANIMATIONS ======== */
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    if (typeof gsap !== 'undefined') {
      gsap.to(card, { scale: 1.02, boxShadow: '0 15px 40px rgba(139,92,246,0.5)', duration: 0.3, ease: 'power2.out', overwrite: true });
    }
  });
  card.addEventListener('mouseleave', () => {
    if (typeof gsap !== 'undefined') {
      gsap.to(card, { scale: 1, boxShadow: '0 10px 30px rgba(139,92,246,0.3)', duration: 0.3, ease: 'power2.out', overwrite: true });
    }
  });
});

/* ======== 11. BUTTON INTERACTIONS ======== */
document.querySelectorAll('.resume-button, .btn, .contact-grid a').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    if (typeof gsap !== 'undefined') {
      gsap.to(btn, { scale: 1.1, background: 'linear-gradient(135deg, #7C3AED, #5B21B6)', duration: 0.3, ease: 'power2.out', overwrite: true });
    }
  });
  btn.addEventListener('mouseleave', () => {
    if (typeof gsap !== 'undefined') {
      gsap.to(btn, { scale: 1, background: btn.classList.contains('contact-grid') ? 'linear-gradient(135deg, #00FFFF, #8B5CF6)' : 'linear-gradient(135deg, #8B5CF6, #6D28D9)', duration: 0.3, ease: 'power2.out', overwrite: true });
    }
  });
});

/* ======== 12. CARD MICRO-ANIMATIONS ======== */
document.querySelectorAll('.skill-block, .project-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    if (typeof gsap !== 'undefined') {
      gsap.to(card, {
        rotationY: 5,
        rotationX: -5,
        scale: 1.03,
        duration: 0.3,
        ease: 'power2.out',
        transformOrigin: 'center center',
        overwrite: true,
        onStart: () => console.log('Hover animation started:', card.className)
      });
    }
  });
  card.addEventListener('mouseleave', () => {
    if (typeof gsap !== 'undefined') {
      gsap.to(card, {
        rotationY: 0,
        rotationX: 0,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
        transformOrigin: 'center center',
        overwrite: true,
        delay: 0.2,
        clearProps: 'transform',
        onComplete: () => console.log('Hover animation reset:', card.className)
      });
    }
  });
});