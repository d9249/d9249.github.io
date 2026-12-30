let observer;

exports.onRouteUpdate = () => {
  observer?.disconnect();
  const demos = document.querySelectorAll("video[data-demo]");
  if (!demos.length || !window.IntersectionObserver) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) return;

  observer = new window.IntersectionObserver((entries, current) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      // Observe once so a reader's pause survives scrolling away and back.
      current.unobserve(target);
      if (!motion.matches && target.currentTime === 0) {
        target.muted = true;
        target.play().catch(() => {}); // Native controls remain available.
      }
    }
  });
  demos.forEach((video) => observer.observe(video));
};
