// Mark current nav link as active based on pathname suffix
(function () {
  const links = document.querySelectorAll('nav a[href]');
  const path = location.pathname;
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href && path.endsWith(href.replace('../', ''))) {
      a.classList.add('active');
    }
  });
})();

