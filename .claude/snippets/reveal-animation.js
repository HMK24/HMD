// Reveal-on-scroll animation — paste into BaseLayout.astro <script> block
// Add `class="reveal"` to any element that should fade in.

document.addEventListener("DOMContentLoaded", function () {
  // Skip on reduced-motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
