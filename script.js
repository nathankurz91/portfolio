(() => {
  const cfg = window.SITE_CONFIG || {};

  // 1. Hydrate customizable personal details from site-config.js
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value) el.textContent = value;
  };

  setText("brand-name", cfg.name);
  setText("brand-monogram", cfg.monogram);
  setText("hero-tagline", cfg.tagline);
  setText("footer-name", cfg.name);
  setText("footer-year", String(new Date().getFullYear()));
  setText("footer-location", cfg.location ? `· ${cfg.location}` : "");
  setText("footer-domain-status", cfg.domainStatus);

  if (cfg.name && cfg.name !== "Your Name") {
    document.title = `${cfg.name} — Software Engineer`;
  }

  const langLabel =
    cfg.primaryLanguage && cfg.secondLanguage
      ? `${cfg.primaryLanguage} & ${cfg.secondLanguage}`
      : "Two Languages";
  setText("ledger-languages", langLabel);
  setText("bilingual-badge", langLabel);

  if (cfg.degree) setText("edu-degree", cfg.degree);
  if (cfg.university) setText("edu-school", cfg.university);
  if (cfg.graduationYear) setText("edu-year", cfg.graduationYear);
  if (cfg.attDates) setText("att-dates", cfg.attDates);
  if (cfg.breckenridgeDates) setText("breckenridge-dates", cfg.breckenridgeDates);
  if (cfg.armyDates) setText("army-dates", cfg.armyDates);

  const wireSocial = (id, url, label) => {
    const el = document.getElementById(id);
    if (!el || !url) return;
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.removeAttribute("aria-disabled");
    el.innerHTML = `${label} <span aria-hidden="true">↗</span>`;
  };
  wireSocial("link-linkedin", cfg.linkedinUrl, "Connect on LinkedIn");
  wireSocial("link-github", cfg.githubUrl, "GitHub");

  // 2. Theme toggle with safe localStorage persistence
  const themeToggle = document.getElementById("theme-toggle");
  const getSavedTheme = () => {
    try {
      return localStorage.getItem("portfolio-theme");
    } catch {
      return null;
    }
  };
  const saveTheme = (theme) => {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage restrictions
    }
  };

  const savedTheme = getSavedTheme();
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  themeToggle?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    saveTheme(next);
  });

  // 3. Sticky header border & scrollspy
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const updateScrollState = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    const scrollPos = window.scrollY + 140;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = `#${sec.id}`;
      }
    }
    for (const link of navLinks) {
      link.classList.toggle("is-active", link.getAttribute("href") === activeId);
    }
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // 4. Mobile navigation drawer
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const siteNav = document.getElementById("site-nav");

  const closeMenu = () => {
    siteNav?.classList.remove("is-open");
    mobileBtn?.setAttribute("aria-expanded", "false");
  };

  mobileBtn?.addEventListener("click", () => {
    const open = siteNav?.classList.toggle("is-open");
    mobileBtn.setAttribute("aria-expanded", String(Boolean(open)));
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));

  // 5. AT&T focus area tabs (accessible keyboard support)
  const tabs = Array.from(document.querySelectorAll(".scope-tab"));
  const panels = Array.from(document.querySelectorAll(".scope-panel"));

  const activateTab = (tab) => {
    const targetId = tab.getAttribute("data-panel");
    tabs.forEach((t) => {
      const selected = t === tab;
      t.classList.toggle("is-active", selected);
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      const show = panel.id === targetId;
      panel.hidden = !show;
      panel.classList.toggle("is-active", show);
    });
  };

  tabs.forEach((tab, idx) => {
    tab.tabIndex = idx === 0 ? 0 : -1;
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(idx + dir + tabs.length) % tabs.length];
        activateTab(next);
        next.focus();
      }
    });
  });

  // 6. Scroll reveal animation
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // 7. Print / save PDF resume action
  document.getElementById("print-resume-btn")?.addEventListener("click", () => {
    window.print();
  });
})();
