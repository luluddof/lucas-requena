/* Portfolio – comportements (le site reste utilisable sans JS) */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.visually-hidden').textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
    menu.classList.toggle('is-open', open);
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
    });
  }

  /* ---------- Ombre du menu au défilement ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Thème clair / sombre ---------- */
  var themeBtn = document.querySelector('.theme-toggle');
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function isDark() {
    var t = root.dataset.theme;
    return t ? t === 'dark' : mq.matches;
  }
  function updateThemeLabel() {
    if (themeBtn) themeBtn.setAttribute('aria-label', isDark() ? 'Passer en thème clair' : 'Passer en thème sombre');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      updateThemeLabel();
    });
    if (mq.addEventListener) mq.addEventListener('change', updateThemeLabel);
    updateThemeLabel();
  }

  /* ---------- Lien actif dans le menu ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__menu a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Tour d'expérience ---------- */
  var towerBuild = document.querySelector('.tower-build');
  var panel = document.querySelector('.tower__panel');
  if (towerBuild && panel) {
    // Construction rangée par rangée à la première apparition
    if ('IntersectionObserver' in window) {
      var build = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { towerBuild.classList.add('is-building'); build.disconnect(); }
      }, { threshold: 0.2 });
      build.observe(towerBuild);
    }

    // Une brique cliquée affiche sa fiche dans le panneau (sans JS, le lien mène à la fiche dans la liste)
    var infos = panel.querySelectorAll('.brick-info');
    var bricks = towerBuild.querySelectorAll('a[data-brick]');
    panel.querySelector('.brick-info--hint').classList.add('is-active');
    towerBuild.addEventListener('click', function (e) {
      var link = e.target.closest('a[data-brick]');
      if (!link) return;
      e.preventDefault();
      var target = document.getElementById('b-' + link.dataset.brick);
      Array.prototype.forEach.call(infos, function (el) { el.classList.toggle('is-active', el === target); });
      Array.prototype.forEach.call(bricks, function (b) {
        if (b === link) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      // Sur mobile, le panneau est sous la tour : on l'amène à l'écran
      var r = target.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }

  /* ---------- Formulaire de contact ---------- */
  var form = document.querySelector('.form');
  if (form) {
    var status = form.querySelector('.form__status');
    function say(msg, isError) {
      status.textContent = msg;
      status.classList.toggle('is-error', !!isError);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = null;
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.willValidate) return;
        var ok = el.checkValidity();
        el.setAttribute('aria-invalid', String(!ok));
        if (!ok && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        say('Merci de remplir correctement les champs obligatoires (adresse e-mail valide).', true);
        firstInvalid.focus();
        return;
      }

      var data = new FormData(form);

      // Service de formulaire pas encore configuré : on ouvre la messagerie de l'internaute.
      if (form.action.indexOf('VOTRE_ID') !== -1) {
        var to = form.dataset.fallbackEmail;
        var subject = 'Contact portfolio – ' + data.get('nom');
        var body = data.get('message') + '\n\n' + data.get('nom') + ' (' + data.get('email') + ')';
        window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        say('Votre messagerie va s\'ouvrir avec le message prêt à être envoyé.');
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      say('Envoi en cours…');
      fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error(res.status);
          form.reset();
          say('Merci ! Votre message a bien été envoyé, je vous réponds rapidement.');
        })
        .catch(function () {
          say('L\'envoi a échoué. Vous pouvez m\'écrire directement à ' + form.dataset.fallbackEmail + '.', true);
        })
        .finally(function () { btn.disabled = false; });
    });

    form.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) {
        e.target.setAttribute('aria-invalid', 'false');
      }
    });
  }
})();
