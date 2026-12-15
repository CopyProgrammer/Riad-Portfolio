new IntersectionObserver(
  ([e]) => e.target.classList.toggle("seen", e.isIntersecting),
  { threshold: 0.12 },
).observe(document.querySelector(".bioShot"));
