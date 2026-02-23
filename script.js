/**
 * ReviveFlow AI — Minimal landing page interactions
 * Smooth scroll and optional CTA tracking placeholder
 */

(function () {
  'use strict';

  // Smooth scroll for anchor links (reinforces CSS scroll-behavior where needed)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Optional: subtle header background on scroll
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 50);
    }, { passive: true });
  }
})();
