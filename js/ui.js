/* Interfeys: til, mavzu, menyu, faol bo'lim, yozilish effekti va paydo bo'lish animatsiyalari. */
(() => {
  const { t } = DX;
  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Mavzu */
  const themeToggle = $("theme-toggle");
  const labelTheme = () => {
    themeToggle.setAttribute("aria-label", t(root.dataset.theme === "dark" ? "a11y.themeToLight" : "a11y.themeToDark"));
  };
  const changeTheme = (theme) => {
    root.classList.add("theme-changing");
    DX.setTheme(theme);
    labelTheme();
    setTimeout(() => root.classList.remove("theme-changing"), 350);
  };
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    DX.store.set("dx-theme", next);
    changeTheme(next);
  });
  DX.systemTheme.addEventListener("change", (event) => {
    if (!DX.store.get("dx-theme")) changeTheme(event.matches ? "dark" : "light");
  });

  /* Mobil menyu */
  const nav = $("nav");
  const menuToggle = $("menu-toggle");
  const setMenu = (open) => {
    root.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", t(open ? "a11y.menuClose" : "a11y.menuOpen"));
  };
  menuToggle.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && root.classList.contains("menu-open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  window.matchMedia("(min-width: 68.75em)").addEventListener("change", () => setMenu(false));

  /* Faol bo'lim va menyudagi chiziq */
  const navLinks = [...nav.querySelectorAll("a")];
  const sections = navLinks.map((a) => document.querySelector(a.hash));
  const indicator = nav.querySelector(".nav-indicator");
  let active = null;
  const moveIndicator = () => {
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  };
  const updateActive = () => {
    const line = window.innerHeight * 0.35;
    let index = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) index = i; });
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) index = sections.length - 1;
    root.classList.toggle("scrolled", window.scrollY > 8);
    if (navLinks[index] === active) return;
    active?.removeAttribute("aria-current");
    active = navLinks[index];
    active.setAttribute("aria-current", "true");
    moveIndicator();
  };
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; updateActive(); });
  }, { passive: true });
  window.addEventListener("resize", () => { updateActive(); moveIndicator(); });

  /* Bloklarning paydo bo'lishi */
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((entry, i) => {
      entry.target.style.setProperty("--delay", `${i * 80}ms`);
      entry.target.classList.add("shown");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  const observeReveals = () => document.querySelectorAll(".reveal:not(.shown)").forEach((el) => observer.observe(el));

  /* Kasblarni yozib-o'chirish effekti */
  let typingTimer = 0;
  const startTyping = () => {
    clearTimeout(typingTimer);
    const typed = $("typed");
    const roles = t("hero.roles");
    typed.textContent = roles[0];
    if (reduced.matches) return;
    let role = 0;
    let length = roles[0].length;
    let deleting = true;
    const step = () => {
      length += deleting ? -1 : 1;
      typed.textContent = roles[role].slice(0, length);
      let delay = deleting ? 35 : 75;
      if (deleting && length === 0) {
        deleting = false;
        role = (role + 1) % roles.length;
        delay = 250;
      } else if (!deleting && length === roles[role].length) {
        deleting = true;
        delay = 2200;
      }
      typingTimer = setTimeout(step, delay);
    };
    typingTimer = setTimeout(step, 2200);
  };
  reduced.addEventListener("change", startTyping);

  /* Til */
  const langButtons = [...document.querySelectorAll("[data-lang]")];
  langButtons.forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.lang !== DX.lang) DX.setLang(b.dataset.lang);
  }));

  const refresh = () => {
    DX.render();
    DX.refreshForm();
    labelTheme();
    setMenu(root.classList.contains("menu-open"));
    langButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === DX.lang)));
    startTyping();
    if (active) moveIndicator();
  };
  // Til almashganda qayta chizilgan bloklar darhol ko'rinadi
  const showRendered = () => {
    document.querySelectorAll("#skills-list .reveal, #projects-list .reveal, #experience-list .reveal").forEach((el) => el.classList.add("shown"));
  };
  document.addEventListener("dx:lang", () => { refresh(); showRendered(); });

  DX.translatePage();
  refresh();
  updateActive();
  observeReveals();
  document.fonts.ready.then(moveIndicator);
})();
