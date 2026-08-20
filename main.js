/* Ridgeline Roofing Expert Ltd */

// Paste the Apps Script URL here after running Skill 03 (Form Backend Setup).
const ENDPOINT = '';

/* ---------- Year ---------- */
(function () {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

/* ---------- Mobile drawer ---------- */
(function () {
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('navDrawer');
  if (!toggle || !drawer) return;

  function close() {
    drawer.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  toggle.addEventListener('click', function () {
    const open = drawer.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  drawer.addEventListener('click', function (e) {
    if (e.target.closest('a')) close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();

/* ---------- Reveal on scroll ---------- */
(function () {
  const items = document.querySelectorAll('.rise');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

  items.forEach(function (el) { io.observe(el); });
})();

/* ---------- Before / after sliders ----------
   Same clip-path reveal as the supplied React component, plus the keyboard
   support the original was missing (it set role="slider" and tabindex but
   never handled keydown). */
(function () {
  document.querySelectorAll('[data-ba]').forEach(function (ba) {
    const top = ba.querySelector('[data-ba-top]');
    const bar = ba.querySelector('[data-ba-bar]');
    const handle = ba.querySelector('[data-ba-handle]');
    if (!top || !bar || !handle) return;

    let dragging = false;

    function set(pct) {
      const p = Math.max(0, Math.min(100, pct));
      top.style.clipPath = 'inset(0 ' + (100 - p) + '% 0 0)';
      bar.style.left = p + '%';
      handle.style.left = p + '%';
      ba.setAttribute('aria-valuenow', String(Math.round(p)));
    }

    function fromX(clientX) {
      const rect = ba.getBoundingClientRect();
      set(((clientX - rect.left) / rect.width) * 100);
    }

    ba.addEventListener('mousedown', function (e) {
      e.preventDefault();
      dragging = true;
      fromX(e.clientX);
    });

    ba.addEventListener('touchstart', function (e) {
      if (e.touches[0]) { dragging = true; fromX(e.touches[0].clientX); }
    }, { passive: true });

    document.addEventListener('mousemove', function (e) {
      if (dragging) fromX(e.clientX);
    });

    document.addEventListener('touchmove', function (e) {
      if (dragging && e.touches[0]) fromX(e.touches[0].clientX);
    }, { passive: true });

    ['mouseup', 'touchend', 'touchcancel'].forEach(function (evt) {
      document.addEventListener(evt, function () { dragging = false; });
    });

    ba.addEventListener('keydown', function (e) {
      const now = Number(ba.getAttribute('aria-valuenow')) || 50;
      const step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft') set(now - step);
      else if (e.key === 'ArrowRight') set(now + step);
      else if (e.key === 'Home') set(0);
      else if (e.key === 'End') set(100);
      else return;
      e.preventDefault();
    });

    set(50);
  });
})();

/* ---------- Quote wizard ---------- */
(function () {
  const form = document.getElementById('quoteForm');
  if (!form) return;

  const steps = Array.from(form.querySelectorAll('.step'));
  const dots = Array.from(form.querySelectorAll('.wizard__dot'));
  const stepNow = document.getElementById('stepNow');
  const backBtn = document.getElementById('backBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const status = document.getElementById('formStatus');
  const done = document.getElementById('formDone');

  const answers = {};
  let i = 0;

  function detailsValid() {
    const last = steps[steps.length - 1];
    return ['name', 'phone', 'email', 'town'].every(function (n) {
      const el = last.querySelector('[name="' + n + '"]');
      return el && el.value.trim() !== '';
    });
  }

  function refresh() {
    steps.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
    dots.forEach(function (d, n) { d.classList.toggle('is-done', n <= i); });
    if (stepNow) stepNow.textContent = String(i + 1);

    backBtn.hidden = i === 0;

    const isLast = i === steps.length - 1;
    nextBtn.hidden = isLast;
    submitBtn.hidden = !isLast;

    if (isLast) {
      submitBtn.disabled = !detailsValid();
    } else {
      const group = steps[i].querySelector('.choices');
      // Steps with choices need a pick before Continue unlocks.
      nextBtn.disabled = !!group && !group.querySelector('.choice.is-picked');
    }
  }

  form.querySelectorAll('.choice').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const group = btn.closest('.choices');
      group.querySelectorAll('.choice').forEach(function (b) { b.classList.remove('is-picked'); });
      btn.classList.add('is-picked');
      answers[group.dataset.name] = btn.value;
      if (i < steps.length - 1) { i++; }
      refresh();
    });
  });

  form.addEventListener('input', refresh);

  nextBtn.addEventListener('click', function () {
    if (i < steps.length - 1) { i++; refresh(); }
  });

  backBtn.addEventListener('click', function () {
    if (i > 0) { i--; refresh(); }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const data = Object.assign({}, answers);
    new FormData(form).forEach(function (v, k) { data[k] = v; });

    if (!detailsValid()) {
      status.textContent = 'Please fill in your name, phone, email and postcode.';
      status.classList.add('is-error');
      return;
    }

    status.classList.remove('is-error');

    if (!ENDPOINT) {
      status.textContent = 'The form is not connected yet. Run the form backend setup and add the endpoint.';
      status.classList.add('is-error');
      return;
    }

    submitBtn.disabled = true;
    status.textContent = 'Sending...';

    fetch(ENDPOINT, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    })
      .then(function () {
        form.style.display = 'none';
        done.classList.add('is-on');
      })
      .catch(function () {
        submitBtn.disabled = false;
        status.textContent = 'That did not send. Please call 07359 207 336 instead.';
        status.classList.add('is-error');
      });
  });

  refresh();
})();
