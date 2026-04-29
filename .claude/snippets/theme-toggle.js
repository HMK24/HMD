// Theme toggle — paste into BaseLayout.astro <script is:inline> block
// Runs before paint to avoid FOUC.

(function () {
  const STORAGE_KEY = "hmd-theme";
  const stored = localStorage.getItem(STORAGE_KEY);
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = stored || (systemDark ? "dark" : "light");

  document.documentElement.setAttribute("data-theme", theme);

  // Expose toggle for nav button
  window.toggleTheme = function () {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEY, next);

    // Update icon
    const icon = document.getElementById("theme-icon");
    if (icon) {
      icon.textContent = next === "dark" ? "◐" : "◑";
    }
  };

  // React to OS theme changes if user hasn't manually toggled
  if (!stored) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const next = e.matches ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        const icon = document.getElementById("theme-icon");
        if (icon) icon.textContent = next === "dark" ? "◐" : "◑";
      }
    });
  }
})();
