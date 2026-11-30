(() => {
  const current = (location.pathname.split("/").pop() || "index.html")
    .replace(/\.html$/, "")
    .toLowerCase();

  document.querySelectorAll(".dk-item").forEach((item) => {
    const href = (item.getAttribute("href") || "")
      .replace(/\.html$/, "")
      .toLowerCase();
    const name = href === "" || href === "index" ? "index" : href;
    if (name === (current || "index")) {
      item.classList.add("is-active");
      item.setAttribute("aria-current", "page");
    }
  });

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = document.querySelectorAll(
    ".dk-head, .dk-card, .dk-sec, .dk-foot"
  );
  if (!targets.length) return;

  targets.forEach((el) => el.classList.add("reveal"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );

  targets.forEach((el) => io.observe(el));
})();
