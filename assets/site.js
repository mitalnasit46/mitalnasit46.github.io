// The html.js class is set inline in <head> so hidden-until-revealed content never flashes.
const seen = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add(entry.target.classList.contains('board-strip') ? 'go' : 'in');
    seen.unobserve(entry.target);
  }
}, { threshold: 0.2 });
document.querySelectorAll('.reveal, .board-strip').forEach((el) => seen.observe(el));
