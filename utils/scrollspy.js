// Tiny scrollspy for docs anchors
(function () {
  const headings = Array.from(document.querySelectorAll('article h1, article h2'));
  if (!headings.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      const id = e.target.id;
      const link = document.querySelector(`aside a[href="#${id}"]`);
      if (!link) return;
      if (e.isIntersecting) link.classList.add('active');
      else link.classList.remove('active');
    });
  }, { rootMargin: '0px 0px -70% 0px', threshold: 0.1 });
  headings.forEach(h => io.observe(h));
})();

