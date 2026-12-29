// The html.js class is set inline in <head> so hidden-until-revealed content never flashes.
const seen = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add(entry.target.classList.contains('board-strip') ? 'go' : 'in');
    seen.unobserve(entry.target);
  }
}, { threshold: 0.2 });
document.querySelectorAll('.reveal, .board-strip').forEach((el) => seen.observe(el));

// Policy pages: mark the contents entry for the section being read.
const tocLinks = new Map([...document.querySelectorAll('.toc a')].map((a) => [a.hash.slice(1), a]));
if (tocLinks.size) {
  const reading = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      tocLinks.forEach((a) => a.classList.remove('on'));
      tocLinks.get(entry.target.id)?.classList.add('on');
    }
  }, { rootMargin: '-20% 0px -70% 0px' });
  tocLinks.forEach((_, id) => { const el = document.getElementById(id); if (el) reading.observe(el); });
}
