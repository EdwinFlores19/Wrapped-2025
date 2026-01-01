import './style.css';
import { introSection } from './sections/intro.js';
import { viralSection } from './sections/viral.js';
import { techSection } from './sections/tech.js';
import { climateSection } from './sections/climate.js';
import { peruSection } from './sections/peru.js';
import { outroSection } from './sections/outro.js';
import { initStarfield } from './components/starfield.js';
import { initCursor } from './components/cursor.js';
import { BackgroundManager } from './components/background.js';
import gsap from 'gsap';

initStarfield();
initCursor();
const bgManager = new BackgroundManager();

const sections = [introSection, viralSection, techSection, climateSection, peruSection, outroSection];
let currentSectionIndex = 0;
let isAnimating = false;

const app = document.querySelector('#app');

// Initial Render
sections.forEach((section, index) => {
  const sectionEl = document.createElement('section');
  sectionEl.id = section.id;
  sectionEl.innerHTML = section.render();
  if (index === 0) sectionEl.classList.add('active');
  app.appendChild(sectionEl);
});

// Initial Animation
const startAnimation = () => {
  const currentEl = document.getElementById(sections[currentSectionIndex].id);
  sections[currentSectionIndex].animate(currentEl);
  bgManager.updateColors(sections[currentSectionIndex].id);
};

startAnimation();

// Scroll Logic
const handleScroll = (direction) => {
  if (isAnimating) return;

  const nextIndex = direction === 'down' ? currentSectionIndex + 1 : currentSectionIndex - 1;

  if (nextIndex >= 0 && nextIndex < sections.length) {
    isAnimating = true;
    const currentEl = document.getElementById(sections[currentSectionIndex].id);
    const nextEl = document.getElementById(sections[nextIndex].id);
    const nextSectionId = sections[nextIndex].id;

    // Update Background Immediately
    bgManager.updateColors(nextSectionId);

    // Timeline for smoother transition
    const tl = gsap.timeline({
      onComplete: () => {
        currentSectionIndex = nextIndex;
        isAnimating = false;
        currentEl.classList.remove('active');
      }
    });

    // 1. Prepare Next Element
    nextEl.classList.add('active');
    gsap.set(nextEl, {
      opacity: 0,
      y: direction === 'down' ? 50 : -50, // Reduced distance for subtlety
      scale: 0.95 // Slight zoom effect
    });

    // 2. Animate Out Current
    tl.to(currentEl, {
      opacity: 0,
      y: direction === 'down' ? -50 : 50,
      scale: 0.95,
      duration: 0.8,
      ease: 'power2.inOut'
    });

    // 3. Animate In Next (Overlap)
    tl.to(nextEl, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: 'power2.out',
      onStart: () => {
        // Trigger internal animations slightly before full arrival
        sections[nextIndex].animate(nextEl);
      }
    }, '-=0.6'); // Overlap by 0.6s
  }
};

window.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaY) > 10) { // Lowered threshold
    handleScroll(e.deltaY > 0 ? 'down' : 'up');
  }
});

// Keyboard support
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') handleScroll('down');
  if (e.key === 'ArrowUp') handleScroll('up');
});

// Touch support (basic)
let touchStartY = 0;
window.addEventListener('touchstart', e => touchStartY = e.touches[0].clientY);
window.addEventListener('touchend', e => {
  const touchEndY = e.changedTouches[0].clientY;
  if (touchStartY - touchEndY > 50) handleScroll('down');
  if (touchEndY - touchStartY > 50) handleScroll('up');
});

// Replay button logic (delegation)
document.addEventListener('click', (e) => {
  if (e.target.id === 'replay-btn') {
    location.reload();
  }
});
