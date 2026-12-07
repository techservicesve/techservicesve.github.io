(function () {
  var translations = {
    en: {
      pageTitle: 'TechServices — Fieldwork Software & Engineering Integrations',
      skipLink: 'Skip to content',
      navSolutions: 'Solutions',
      navIntegrations: 'Integrations',
      navApproach: 'Approach',
      navContact: 'Contact',
      heroEyebrow: 'Software Development & Technical Consulting',
      heroTitle: 'Fieldwork software built for mobile engineering teams.',
      heroLead:
        'TechServices designs and delivers practical tools for on-site technicians, building management operators, and engineering teams—connecting field reporting directly to the systems your business runs on.',
      heroCtaPrimary: 'Start a conversation',
      heroCtaSecondary: 'Explore solutions',
      metric1Title: 'Offline-first',
      metric1Desc: 'Reliable in basements & rooftops',
      metric2Title: 'BMS / CMMS',
      metric2Desc: 'Direct API & work-order sync',
      metric3Title: 'Zero bloat',
      metric3Desc: 'Built for real field workflows',
      panelTitle: 'Field-to-Office Architecture',
      cap1Title: 'Mobile Field Reporting',
      cap1Desc: 'Offline-ready inspections, structured checklists, photo logs, and asset tagging.',
      cap2Title: 'BMS & CMMS Integrations',
      cap2Desc: 'Reliable APIs syncing work orders, telemetry, and compliance records.',
      cap3Title: 'Engineering Advisory',
      cap3Desc: 'Pragmatic architecture, workflow automation, and custom tooling.',
      solEyebrow: 'Solutions',
      solTitle: 'Purpose-built for teams working on-site',
      solIntro:
        'Generic office software breaks down in mechanical rooms, rooftops, and job sites. We build tools that respect connectivity limits, gloved hands, and tight engineering schedules.',
      sol1Title: 'Mobile Fieldwork Reporting',
      sol1Desc:
        'Fast, offline-first mobile forms and inspection workflows that capture measurements, photos, timestamps, and signatures—then sync cleanly when signal returns.',
      sol1Tag1: 'Offline-first sync',
      sol1Tag2: 'Asset & QR tagging',
      sol1Tag3: 'Automated PDF reports',
      sol2Title: 'Building & Engineering Integrations',
      sol2Desc:
        'Bridge the gap between field teams and back-office platforms. We integrate mobile apps with BMS, CMMS, ERP, and document repositories without manual re-entry.',
      sol2Tag1: 'REST & webhook pipelines',
      sol2Tag2: 'Work order sync',
      sol2Tag3: 'Telemetry ingestion',
      sol3Title: 'Software Development & Consulting',
      sol3Desc:
        'From scoping an internal tool to modernizing legacy reporting spreadsheets, we provide hands-on engineering, architecture reviews, and maintainable codebases.',
      sol3Tag1: 'Technical discovery',
      sol3Tag2: 'Custom web & mobile',
      sol3Tag3: 'Long-term support',
      intEyebrow: 'Where We Fit',
      intTitle: 'Connecting field operations with building management',
      int1Title: 'Building Management Teams',
      int1Desc:
        'Keep facility managers, maintenance supervisors, and property operators aligned with real-time visibility into site walks, preventive maintenance, and equipment health.',
      int1Item1: 'Standardized HVAC, electrical, and safety inspection logs',
      int1Item2: 'Automatic work-order creation from field findings',
      int1Item3: 'Audit-ready compliance history per building and asset',
      int2Title: 'Engineering & Commissioning Teams',
      int2Desc:
        'Eliminate transcription errors between site visits and engineering deliverables. Structure field measurements once and route them to reports, CAD/BIM trackers, or client portals.',
      int2Item1: 'Structured commissioning checklists and punch lists',
      int2Item2: 'Photo-annotated deficiency tracking with location metadata',
      int2Item3: 'Clean data exports to spreadsheets, databases, and APIs',
      appEyebrow: 'How We Work',
      appTitle: 'Pragmatic engineering from discovery to deployment',
      step1Title: 'Field Discovery',
      step1Desc:
        'We shadow or map how your technicians and engineers actually capture data today, identifying friction and integration bottlenecks.',
      step2Title: 'Focused Architecture',
      step2Desc:
        'We design lean, reliable software and APIs that fit your existing stack—no unnecessary complexity or vendor lock-in.',
      step3Title: 'Iterative Delivery',
      step3Desc:
        'Working milestones are tested with real field workflows early so edge cases like poor signal or legacy formats are solved fast.',
      step4Title: 'Clean Handover',
      step4Desc:
        'Clear documentation, automated deployments, and ongoing consulting support whenever your operations scale.',
      conEyebrow: 'Get in Touch',
      conTitle: 'Have a fieldwork or integration challenge?',
      conDesc:
        'Whether you need a custom mobile reporting tool, an integration between field teams and building management software, or technical consulting on an existing project, let’s talk.',
      conBtnEmail: 'Email TechServices',
      conBtnCopy: 'Copy email address',
      conLabelPhone: 'Phone / WhatsApp',
      conLabelEmail: 'Email',
      conLabelAddress: 'Address',
      qrWhatsapp: 'Scan to chat on WhatsApp',
      qrTelegram: 'Scan to chat on Telegram',
      formNameLabel: 'Full name',
      formNameError: 'Please enter your name.',
      formEmailLabel: 'Work email',
      formEmailError: 'Please enter a valid email address.',
      formMsgLabel: 'Project details',
      formMsgError: 'Please describe your project (at least 10 characters).',
      formSubmit: 'Send inquiry',
      footerTag: 'Software Development & Consulting.',
      copiedPrefix: 'Copied: ',
      emailPrefix: 'Email: ',
      openingMailPrefix: 'Opening your email client to send the inquiry to '
    },
    es: {
      pageTitle: 'TechServices — Software de Campo e Integraciones de Ingeniería',
      skipLink: 'Ir al contenido',
      navSolutions: 'Soluciones',
      navIntegrations: 'Integraciones',
      navApproach: 'Enfoque',
      navContact: 'Contacto',
      heroEyebrow: 'Desarrollo de Software y Consultoría Técnica',
      heroTitle: 'Software de campo diseñado para equipos móviles de ingeniería.',
      heroLead:
        'TechServices diseña y desarrolla herramientas prácticas para técnicos en sitio, operadores de gestión de edificios y equipos de ingeniería, conectando los reportes de campo directamente con los sistemas de tu empresa.',
      heroCtaPrimary: 'Iniciar conversación',
      heroCtaSecondary: 'Ver soluciones',
      metric1Title: 'Offline-first',
      metric1Desc: 'Confiable en sótanos y azoteas',
      metric2Title: 'BMS / CMMS',
      metric2Desc: 'Sincronización directa por API',
      metric3Title: 'Sin fricción',
      metric3Desc: 'Hecho para flujos reales de campo',
      panelTitle: 'Arquitectura Campo-Oficina',
      cap1Title: 'Reportes Móviles en Sitio',
      cap1Desc: 'Inspecciones sin conexión, listas de verificación, registro fotográfico y etiquetado de activos.',
      cap2Title: 'Integraciones BMS y CMMS',
      cap2Desc: 'APIs confiables que sincronizan órdenes de trabajo, telemetría y registros de cumplimiento.',
      cap3Title: 'Asesoría en Ingeniería',
      cap3Desc: 'Arquitectura pragmática, automatización de flujos y herramientas a medida.',
      solEyebrow: 'Soluciones',
      solTitle: 'Diseñado para equipos que trabajan en sitio',
      solIntro:
        'El software genérico de oficina falla en cuartos de máquinas, azoteas y obras. Creamos herramientas que respetan los límites de conectividad y los tiempos exigentes de ingeniería.',
      sol1Title: 'Reportes Móviles de Campo',
      sol1Desc:
        'Formularios móviles rápidos y flujos de inspección sin conexión que capturan mediciones, fotos, marcas de tiempo y firmas, y sincronizan al recuperar señal.',
      sol1Tag1: 'Sincronización offline',
      sol1Tag2: 'Etiquetado QR y activos',
      sol1Tag3: 'Reportes PDF automáticos',
      sol2Title: 'Integraciones de Edificios e Ingeniería',
      sol2Desc:
        'Conectamos a los equipos de campo con las plataformas de oficina: integramos apps móviles con BMS, CMMS, ERP y repositorios documentales sin doble digitación.',
      sol2Tag1: 'Pipelines REST y webhooks',
      sol2Tag2: 'Órdenes de trabajo',
      sol2Tag3: 'Ingesta de telemetría',
      sol3Title: 'Desarrollo de Software y Consultoría',
      sol3Desc:
        'Desde definir el alcance de una herramienta interna hasta modernizar hojas de cálculo heredadas, ofrecemos ingeniería práctica, revisión de arquitectura y código mantenible.',
      sol3Tag1: 'Descubrimiento técnico',
      sol3Tag2: 'Web y móvil a medida',
      sol3Tag3: 'Soporte continuo',
      intEyebrow: 'Dónde Encajamos',
      intTitle: 'Conectando las operaciones de campo con la gestión de edificios',
      int1Title: 'Equipos de Gestión de Edificios',
      int1Desc:
        'Mantén alineados a gerentes de instalaciones, supervisores de mantenimiento y operadores con visibilidad en tiempo real de recorridos, mantenimiento preventivo y estado de equipos.',
      int1Item1: 'Registros estandarizados de HVAC, electricidad y seguridad',
      int1Item2: 'Creación automática de órdenes de trabajo desde hallazgos en sitio',
      int1Item3: 'Historial auditable de cumplimiento por edificio y activo',
      int2Title: 'Equipos de Ingeniería y Puesta en Marcha',
      int2Desc:
        'Elimina errores de transcripción entre visitas de obra y entregables de ingeniería. Estructura las mediciones una sola vez y envíalas a reportes, rastreadores CAD/BIM o portales.',
      int2Item1: 'Listas de verificación de comisionamiento y punch lists',
      int2Item2: 'Seguimiento de deficiencias con fotos y metadatos de ubicación',
      int2Item3: 'Exportación limpia a hojas de cálculo, bases de datos y APIs',
      appEyebrow: 'Cómo Trabajamos',
      appTitle: 'Ingeniería pragmática del descubrimiento al despliegue',
      step1Title: 'Descubrimiento en Campo',
      step1Desc:
        'Mapeamos cómo tus técnicos e ingenieros capturan datos hoy, identificando fricciones y cuellos de botella de integración.',
      step2Title: 'Arquitectura Enfocada',
      step2Desc:
        'Diseñamos software y APIs ligeras y confiables que se adaptan a tu infraestructura actual, sin complejidad innecesaria.',
      step3Title: 'Entrega Iterativa',
      step3Desc:
        'Probamos hitos funcionales con flujos reales de campo desde el inicio para resolver rápido casos límite como baja señal.',
      step4Title: 'Entrega Limpia',
      step4Desc:
        'Documentación clara, despliegues automatizados y acompañamiento técnico continuo a medida que crece tu operación.',
      conEyebrow: 'Contacto',
      conTitle: '¿Tienes un reto de campo o integración?',
      conDesc:
        'Ya sea que necesites una herramienta móvil de reportes, integrar equipos de campo con gestión de edificios o consultoría técnica en un proyecto existente, conversemos.',
      conBtnEmail: 'Enviar correo a TechServices',
      conBtnCopy: 'Copiar correo electrónico',
      conLabelPhone: 'Teléfono / WhatsApp',
      conLabelEmail: 'Correo',
      conLabelAddress: 'Dirección',
      qrWhatsapp: 'Escanea para chatear por WhatsApp',
      qrTelegram: 'Escanea para chatear por Telegram',
      formNameLabel: 'Nombre completo',
      formNameError: 'Por favor ingresa tu nombre.',
      formEmailLabel: 'Correo laboral',
      formEmailError: 'Por favor ingresa un correo electrónico válido.',
      formMsgLabel: 'Detalles del proyecto',
      formMsgError: 'Por favor describe tu proyecto (mínimo 10 caracteres).',
      formSubmit: 'Enviar consulta',
      footerTag: 'Desarrollo de Software y Consultoría.',
      copiedPrefix: 'Copiado: ',
      emailPrefix: 'Correo: ',
      openingMailPrefix: 'Abriendo tu cliente de correo para enviar la consulta a '
    }
  };

  var currentLang = document.documentElement.lang === 'es' ? 'es' : 'en';
  var langButtons = document.querySelectorAll('.lang-btn');

  var applyLanguage = function (lang) {
    currentLang = lang === 'es' ? 'es' : 'en';
    var dict = translations[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    });
  };

  applyLanguage(currentLang);

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var chosen = btn.getAttribute('data-lang');
      if (chosen !== 'en' && chosen !== 'es') return;
      try {
        localStorage.setItem('ts-lang', chosen);
      } catch (e) {}
      applyLanguage(chosen);
    });
  });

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
          document.documentElement.removeAttribute('data-theme');
        } else {
          localStorage.setItem('color-scheme', target);
          schemeMeta.content = target;
          document.documentElement.setAttribute('data-theme', target);
        }
      } catch (e) {
        schemeMeta.content = target === sys ? 'light dark' : target;
        if (target === sys) {
          document.documentElement.removeAttribute('data-theme');
        } else {
          document.documentElement.setAttribute('data-theme', target);
        }
      }
    });

    window.addEventListener('storage', function (event) {
      if (event.key === 'color-scheme') {
        if (event.newValue === 'light' || event.newValue === 'dark') {
          schemeMeta.content = event.newValue;
          document.documentElement.setAttribute('data-theme', event.newValue);
        } else {
          schemeMeta.content = 'light dark';
          document.documentElement.removeAttribute('data-theme');
        }
      }
    });
  }

  /* Copy email button */
  if (copyEmailBtn && copyStatus) {
    copyEmailBtn.addEventListener('click', function () {
      var email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;
      var dict = translations[currentLang];

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            copyStatus.textContent = dict.copiedPrefix + email;
          },
          function () {
            copyStatus.textContent = dict.emailPrefix + email;
          }
        );
      } else {
        copyStatus.textContent = dict.emailPrefix + email;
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
        formStatus.textContent = translations[currentLang].openingMailPrefix + recipient + '.';
      }
    });
  }
})();
