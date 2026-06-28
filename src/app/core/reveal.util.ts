export function observeReveal(root: Element): void {
  const elements = Array.from(root.querySelectorAll('.reveal'));
  if (!elements.length) return;

  const show = (el: Element) => el.classList.add('visible');

  if (typeof IntersectionObserver === 'undefined') {
    elements.forEach(show);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && show(e.target)),
    { threshold: 0.05, rootMargin: '0px 0px 60px 0px' }
  );

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      show(el);
    }
    observer.observe(el);
  });
}
