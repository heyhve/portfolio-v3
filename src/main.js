if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
  for (const section of document.querySelectorAll("main section")) {
    if (section.getBoundingClientRect().top < window.innerHeight) continue;
    section.classList.add("scroll-reveal");
    observer.observe(section);
  }
}

if (import.meta.env.PROD) {
  const startAnalytics = async () => {
    const { default: posthog } = await import("posthog-js");
    // Separate SDK evaluation and initialization so pending input can run.
    if (window.scheduler?.yield) await window.scheduler.yield();
    posthog.init("phc_hPyN9TDpc1LtN1z0xJNywMsA1kw2c8IgPl7vhFr08vh", {
      api_host: "https://us.i.posthog.com",
      disable_surveys: true,
      // Keep replay enabled and let PostHog inline large stylesheets during idle time.
      session_recording: { inlineStylesheetBudgetRules: 100 },
      person_profiles: "identified_only",
    });
  };
  window.addEventListener(
    "load",
    () => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(startAnalytics, { timeout: 1000 });
      } else {
        startAnalytics();
      }
    },
    { once: true },
  );
}
