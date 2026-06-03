/* Shared casino utility */
export function animateValue(element, start, end, duration, formatter) {
  const range = end - start;
  const step = range / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += step;
    if (current >= end) {
      current = end;
      clearInterval(timer);
    }
    element.textContent = formatter ? formatter(Math.floor(current)) : Math.floor(current);
  }, 16);
}

export function observeFadeUp(selector = '.fade-up') {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(selector).forEach((el) => observer.observe(el));
}
