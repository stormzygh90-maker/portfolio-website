(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var menuBtn = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  var pages = document.querySelectorAll('.page');
  var navLinks = document.querySelectorAll('[data-nav]');
  var filterBtns = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('#project-grid .card');
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  function showPage(id) {
    pages.forEach(function (p) {
      p.classList.toggle('active', p.id === 'page-' + id);
    });
    navLinks.forEach(function (a) {
      if (a.getAttribute('data-nav') === id) {
        a.setAttribute('aria-current', 'page');
      } else {
        a.removeAttribute('aria-current');
      }
    });
    mobileNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var target = link.getAttribute('data-nav');
      window.location.hash = target;
      showPage(target);
    });
  });

  window.addEventListener('hashchange', function () {
    var id = window.location.hash.replace('#', '') || 'home';
    if (document.getElementById('page-' + id)) showPage(id);
  });

  themeBtn.addEventListener('click', function () {
    root.classList.toggle('dark');
    themeBtn.textContent = root.classList.contains('dark') ? 'White Theme' : 'Dark Theme';
  });

  menuBtn.addEventListener('click', function () {
    var open = mobileNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-category');
        var stack = (card.getAttribute('data-stack') || '').split(',');
        var match = filter === 'All' || cat === filter || stack.indexOf(filter) !== -1;
        card.style.display = match ? 'block' : 'none';
      });
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = document.getElementById('export-name').value.trim();
    var em = document.getElementById('export-email').value.trim();
    var msg = document.getElementById('export-message').value.trim();
    if (!n || !em || !msg) {
      status.textContent = 'Please complete all fields.';
      return;
    }
    status.textContent = 'Thank you, ' + n + '. Message recorded.';
    form.reset();
  });
})();
