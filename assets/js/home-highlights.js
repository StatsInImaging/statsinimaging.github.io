(function () {
  'use strict';

  document.querySelectorAll('[data-si-highlights]').forEach(function (root) {
    var slides = Array.from(root.querySelectorAll('[data-highlight-slide]'));
    var dots = Array.from(root.querySelectorAll('[data-highlight-index]'));
    var controls = root.querySelector('[data-highlight-controls]');
    var previous = root.querySelector('[data-highlight-prev]');
    var next = root.querySelector('[data-highlight-next]');
    var toggle = root.querySelector('[data-highlight-toggle]');
    var count = root.querySelector('[data-highlight-count]');
    var status = root.querySelector('[data-highlight-status]');
    if (slides.length < 2 || !controls || !previous || !next || !toggle) return;

    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var rotating = !motion.matches;
    var hovering = false;
    var current = 0;
    var timer = null;

    function render(announce) {
      slides.forEach(function (slide, index) {
        slide.hidden = index !== current;
        slide.inert = index !== current;
        slide.setAttribute('aria-hidden', String(index !== current));
      });
      dots.forEach(function (dot, index) { dot.setAttribute('aria-pressed', String(index === current)); });
      count.textContent = (current + 1) + ' / ' + slides.length;
      if (announce) {
        status.textContent = 'Highlight ' + (current + 1) + ' of ' + slides.length + ': ' + slides[current].querySelector('h3').textContent;
      }
    }

    function schedule() {
      if (timer !== null) window.clearInterval(timer);
      timer = null;
      toggle.textContent = rotating ? 'Pause' : 'Play';
      toggle.setAttribute('aria-label', rotating ? 'Pause automatic highlights' : 'Start automatic highlights');
      if (rotating && !hovering && !document.hidden) {
        timer = window.setInterval(function () {
          current = (current + 1) % slides.length;
          render(false);
        }, 12000);
      }
    }

    function select(index) {
      current = (index + slides.length) % slides.length;
      rotating = false;
      render(true);
      schedule();
    }

    previous.addEventListener('click', function () { select(current - 1); });
    next.addEventListener('click', function () { select(current + 1); });
    dots.forEach(function (dot, index) { dot.addEventListener('click', function () { select(index); }); });
    toggle.addEventListener('click', function () { rotating = !rotating; schedule(); });
    root.addEventListener('mouseenter', function () { hovering = true; schedule(); });
    root.addEventListener('mouseleave', function () { hovering = false; schedule(); });
    root.addEventListener('focusin', function (event) {
      if (event.target !== toggle) { rotating = false; schedule(); }
    });
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', function (event) {
      if (event.matches) { rotating = false; schedule(); }
    });

    root.classList.add('is-enhanced');
    render(false);
    controls.hidden = false;
    schedule();
  });
}());
