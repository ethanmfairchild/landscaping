/* ============================================================
   Spring Creek Landscaping & Lighting — site scripts
   ============================================================ */

// Inject dynamic year in footer.
const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const navElement = document.querySelector('#theNav');
const btnElement = document.querySelector('#theButton');

// Toggle hamburger menu
if (btnElement && navElement) {
  btnElement.addEventListener('click', () => {
    navElement.classList.toggle('open');
    btnElement.classList.toggle('open');
  });
}

// Close parent dropdowns when clicking anywhere else on the page
document.addEventListener('click', (e) => {
  if (!e.target.closest('.parent')) {
    document.querySelectorAll('.parent.open').forEach(el => el.classList.remove('open'));
  }
});

// Dropdown (mobile + desktop) — click to open "Our Work"
document.querySelectorAll('.parent > a').forEach(item => {
  item.addEventListener('click', function (e) {
    e.preventDefault();
    const parent = this.parentElement;
    const isOpen = parent.classList.toggle('open');
    this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
});

// Hero Slider — auto-looping fade carousel
const heroSwiper = new Swiper('.hero-slider', {
  loop: true,
  effect: 'fade',
  fadeEffect: { crossFade: true },
  speed: 1200,
  grabCursor: true,
  autoplay: {
    delay: 4500,
    disableOnInteraction: false,
    pauseOnMouseEnter: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});

// Safety net: if autoplay ever stalls (some tab-focus edge cases), kick it back on.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && heroSwiper && heroSwiper.autoplay && !heroSwiper.autoplay.running) {
    heroSwiper.autoplay.start();
  }
});