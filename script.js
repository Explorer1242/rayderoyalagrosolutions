/* ==========================================================
   RaydeRoyal Agro. Solutions Ltd - script.js
   This file controls how the website BEHAVES (things that move
   or react when you click or scroll). Words are in index.html,
   looks are in style.css.

   CONTENTS
   0. Settings (WhatsApp number)
   1. Mobile menu (the ☰ button)
   2. Hero slideshow
   3. Fade-in on scroll
   4. Highlight the current section in the menu
   5. Contact form -> WhatsApp
   6. Footer year
   ========================================================== */

/* 0. SETTINGS
   WhatsApp number in international format: country code (234)
   then the number WITHOUT the first 0. No + sign, no spaces.
   (The WhatsApp links in index.html also contain this number.) */
const WHATSAPP_NUMBER = '2348033951965';

/* 1. MOBILE MENU: the ☰ button opens and closes the menu on phones */
const burger = document.getElementById('burger');
const links  = document.getElementById('links');

burger.onclick = () => {
  const isOpen = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen);
};
// close the menu after tapping any menu link
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
}));

/* 2. HERO SLIDESHOW
   The slides are the .slide divs in index.html (one per photo).
   The dots are created automatically, one per slide.
   To change the speed, edit SLIDE_SECONDS. */
const SLIDE_SECONDS = 5;
const slides = [...document.querySelectorAll('.slide')];
const dots   = document.getElementById('dots');
let current = 0;
let timer;

// create one dot per slide; clicking a dot jumps to that slide
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', 'Slide ' + (i + 1));
  dot.onclick = () => { showSlide(i); startTimer(); };
  dots.appendChild(dot);
});

// show slide number i (wraps around at the start and end)
function showSlide(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle('on', k === current));
  [...dots.children].forEach((d, k) => d.classList.toggle('on', k === current));
}

// automatically move to the next slide every few seconds
function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => showSlide(current + 1), SLIDE_SECONDS * 1000);
}

showSlide(0);
startTimer();

/* 3. FADE IN ON SCROLL
   Anything with class "reveal" in index.html fades in and slides up
   the first time it appears on screen. */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);   // only animate once
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* 4. HIGHLIGHT THE CURRENT SECTION IN THE MENU
   As you scroll, the menu link of the section on screen gets the
   yellow underline (class "active"). */
const menuLinks = [...links.querySelectorAll('a[href^="#"]')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      menuLinks.forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('header[id], section[id]').forEach(s => sectionObserver.observe(s));

/* 5. CONTACT FORM -> WHATSAPP
   There is no server. When someone presses "Send on WhatsApp" we build
   a message from the form and open WhatsApp with it ready to send. */
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();                                   // don't reload the page
  const name    = document.getElementById('n').value;   // "Your name" box
  const service = document.getElementById('s').value;   // "What do you need?" dropdown
  const message = document.getElementById('m').value;   // "Tell us what you need" box
  const text = `Hello RaydeRoyal, my name is ${name}. I need: ${service}. ${message}`;
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank');
});

/* 6. FOOTER YEAR: keeps the (c) year up to date automatically */
document.getElementById('y').textContent = new Date().getFullYear();
