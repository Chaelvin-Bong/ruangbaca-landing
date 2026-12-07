(function () {
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches) {
    document.documentElement.style.scrollBehavior = "auto";
  }
})();
