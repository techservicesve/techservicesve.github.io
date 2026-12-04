(function () {
  var navToggle = document.getElementById('nav-toggle');
  var primaryNav = document.getElementById('primary-nav');
  var themeToggle = document.getElementById('theme-toggle');
  var copyEmailBtn = document.getElementById('copy-email-btn');
  var copyStatus = document.getElementById('copy-status');
  var contactForm = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');
  var yearEl = document.getElementById('year');
  var schemeMeta = document.querySelector('meta[name="color-scheme"]');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Mobile navigation */
  if (navToggle && primaryNav) {
    var closeNav = function () {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* Two-state color-scheme toggle backed by <meta name="color-scheme"> */
  if (themeToggle && schemeMeta) {
    var systemScheme = function () {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    var renderedScheme = function () {
      if (schemeMeta.content === 'light' || schemeMeta.content === 'dark') {
        return schemeMeta.content;
      }
      return systemScheme();
    };

    themeToggle.addEventListener('click', function () {
      var target = renderedScheme() === 'dark' ? 'light' : 'dark';
      var sys = systemScheme();

      try {
        if (target === sys) {
          localStorage.removeItem('color-scheme');
          schemeMeta.content = 'light dark';
        } else {
          localStorage.setItem('color-scheme', target);
          schemeMeta.content = target;
        }
      } catch (e) {
        schemeMeta.content = target === sys ? 'light dark' : target;
      }
    });

    window.addEventListener('storage', function (event) {
      if (event.key === 'color-scheme') {
        schemeMeta.content =
          event.newValue === 'light' || event.newValue === 'dark'
            ? event.newValue
            : 'light dark';
      }
    });
  }

  /* Copy email button */
  if (copyEmailBtn && copyStatus) {
    copyEmailBtn.addEventListener('click', function () {
      var email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            copyStatus.textContent = 'Copied: ' + email;
          },
          function () {
            copyStatus.textContent = 'Email: ' + email;
          }
        );
      } else {
        copyStatus.textContent = 'Email: ' + email;
      }
    });
  }

  /* Accessible form error announcement & :user-invalid sync */
  if (contactForm) {
    var supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    var dirtyState = new WeakMap();
    var flagged = new WeakSet();
    var announced = new WeakSet();

    var announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.classList.add('visually-hidden');
    document.body.append(announcer);
    var announceTimer;
    var announcedField;

    var linkError = function (el, shown) {
      var errorId = el.dataset.error;
      if (!errorId) return;
      var ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter(function (id) { return id && id !== errorId; });
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    var spokenText = function (node) {
      var copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach(function (n) { n.remove(); });
      return copy.textContent.replace(/\s+/g, ' ').trim();
    };

    var announceError = function (el) {
      var error = document.getElementById(el.dataset.error);
      if (!error) return;
      var label = el.labels && el.labels[0] ? spokenText(el.labels[0]) + ': ' : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(function () {
        announcer.textContent = label + spokenText(error);
      }, 500);
    };

    var isFieldUserInvalid = function (el) {
      if (supportsUserInvalid) {
        return el.matches(':user-invalid');
      }
      var state = dirtyState.get(el);
      return Boolean(state && state.hasBlurred && !el.validity.valid);
    };

    var syncAria = function (el, announce) {
      if (!el.matches || !el.matches('input, select, textarea')) return;
      var invalid = isFieldUserInvalid(el);

      if (!supportsUserInvalid) {
        el.classList.toggle('user-invalid-fallback', invalid);
      }

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    contactForm.querySelectorAll('input, select, textarea').forEach(function (el) {
      syncAria(el, false);
    });

    contactForm.addEventListener('blur', function (e) {
      if (!supportsUserInvalid && e.target.matches('input, select, textarea')) {
        var state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(e.target, state);
      }
      syncAria(e.target, true);
    }, true);

    contactForm.addEventListener('input', function (e) {
      if (!supportsUserInvalid && e.target.matches('input, select, textarea')) {
        var state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(e.target, state);
      }
      if (e.target.hasAttribute('aria-invalid')) {
        syncAria(e.target, false);
      }
    });

    contactForm.addEventListener('invalid', function (e) {
      if (!supportsUserInvalid) {
        dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
      }
      announced.add(e.target);
      syncAria(e.target, false);
    }, true);

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        var firstInvalid = contactForm.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var name = document.getElementById('contact-name').value.trim();
      var email = document.getElementById('contact-email').value.trim();
      var message = document.getElementById('contact-message').value.trim();
      var recipient = contactForm.getAttribute('data-mailto') || 'techservicesinfo01@gmail.com';
      var subject = encodeURIComponent('TechServices Inquiry from ' + name);
      var body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);

      window.location.href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body;
      if (formStatus) {
        formStatus.textContent = 'Opening your email client to send the inquiry to ' + recipient + '.';
      }
    });
  }
})();
