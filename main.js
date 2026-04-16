(function () {
  // Initialize Lenis Smooth Scroll
  let lenis;
  if (typeof Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Register GSAP ScrollTrigger
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }
  }

  const header = document.querySelector(".site-header");
  const headerHeight = () => (header ? header.offsetHeight : 0);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight() - 4;
      if (typeof lenis !== "undefined" && lenis) {
        lenis.scrollTo(target, { offset: -headerHeight() - 4 });
      } else {
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
      const mobileNav = document.getElementById("mobileNav");
      if (mobileNav && !mobileNav.hidden) {
        mobileNav.hidden = true;
        const burger = document.getElementById("navBurger");
        if (burger) burger.setAttribute("aria-expanded", "false");
      }
    });
  });

  const burger = document.getElementById("navBurger");
  const mobileNav = document.getElementById("mobileNav");
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleLabel = themeToggle
    ? themeToggle.querySelector("[data-theme-label]")
    : null;
  const THEME_STORAGE_KEY = "portfolio-theme";
  if (burger && mobileNav) {
    burger.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    .matches;

  /* GSAP Animations */
  if (!reduceMotion && typeof gsap !== "undefined") {
    // Hero Entrance Timeline
    const tl = gsap.timeline();
    
    tl.fromTo(".logo", { y: -20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out" })
      .fromTo(".nav a", { y: -20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" }, "-=0.6")
      .fromTo(".hero__avatar", { scale: 0.8, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: "back.out(1.5)" }, "-=0.4")
      .fromTo(".hero__eyebrow", { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out" }, "-=0.6")
      .fromTo(".hero__line", { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out" }, "-=0.4")
      .fromTo(".hero__cta", { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out" }, "-=0.4");

    // Scroll Reveals
    const revealEls = document.querySelectorAll(".anim-reveal");
    revealEls.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 50, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    // Staggered lists (Projects, Stack)
    gsap.utils.toArray('.projects-carousel .project').forEach(project => {
      gsap.fromTo(project, 
        { y: 60, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: project, start: "top 90%" } }
      );
    });
    
    gsap.utils.toArray('.stack-logos li').forEach((logo, i) => {
      gsap.fromTo(logo, 
        { y: 30, autoAlpha: 0, scale: 0.8 },
        { y: 0, autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)", scrollTrigger: { trigger: '.stack-logos', start: "top 85%" }, delay: i * 0.05 }
      );
    });

    // Dynamic Background Shift on Projects Section
    if (typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.create({
        trigger: "#projects",
        start: "top 50%",
        end: "bottom 50%",
        onEnter: () => document.body.classList.add("theme-indigo"),
        onLeave: () => document.body.classList.remove("theme-indigo"),
        onEnterBack: () => document.body.classList.add("theme-indigo"),
        onLeaveBack: () => document.body.classList.remove("theme-indigo"),
      });
    }

  } else {
    document.querySelectorAll(".anim-reveal").forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = "none";
      el.classList.add("is-visible");
    });
  }

  /* Nav active & Smart Header — scroll position */
  const navLinks = document.querySelectorAll("[data-nav]");
  const sections = document.querySelectorAll("[data-section]");
  let navTick = false;
  
  function syncNav() {
    if (navTick) return;
    navTick = true;
    requestAnimationFrame(() => {
      navTick = false;
      const currentScrollY = window.scrollY;
      
      // Smart Header Logic
      if (header) {
        if (currentScrollY <= 50) {
          header.classList.remove("is-pill");
        } else {
          header.classList.add("is-pill");
        }
      }

      // Section active states
      const probe = currentScrollY + window.innerHeight * 0.35;
      let current = sections[0];
      for (const s of sections) {
        if (s.offsetTop <= probe) current = s;
      }
      const id = current ? current.getAttribute("id") : "";
      navLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
      });
    });
  }
  if (navLinks.length && sections.length) {
    window.addEventListener("scroll", syncNav, { passive: true });
    window.addEventListener("resize", syncNav, { passive: true });
    syncNav();
  }

  /* Hero ambient parallax (does not fight orb keyframes) */
  const hero = document.querySelector(".hero");
  const ambient = document.querySelector(".hero__ambient");
  if (hero && ambient && !reduceMotion) {
    hero.addEventListener(
      "pointermove",
      (e) => {
        const r = hero.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ambient.style.transform = `translate3d(${px * 18}px, ${py * 12}px, 0)`;
      },
      { passive: true }
    );
    hero.addEventListener(
      "pointerleave",
      () => {
        ambient.style.transform = "";
      },
      { passive: true }
    );
  }

  /* GSAP Magnetic */
  const strength = 0.4;
  function magnetic(el) {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      if (typeof gsap !== "undefined") {
        gsap.to(el, { x: dx * strength, y: dy * strength, duration: 0.5, ease: "power3.out" });
      } else {
        el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
      }
    });
    el.addEventListener("pointerleave", () => {
      if (typeof gsap !== "undefined") {
        gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.3)" });
      } else {
        el.style.transform = "";
      }
    });
  }
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    if (!reduceMotion) magnetic(el);
  });

  /* Tilt */
  function setupTilt(el) {
    const max = 9;
    el.addEventListener("pointerenter", () => el.classList.add("is-tilting"));
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) scale3d(1.02, 1.02, 1)`;
    });
    el.addEventListener("pointerleave", () => {
      el.classList.remove("is-tilting");
      el.style.transform = "";
    });
  }
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    if (!reduceMotion) setupTilt(el);
  });

  /* Count-up */
  function easeOutExpo(t) {
    return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  const statNum = document.querySelector(".stat__num[data-count]");
  if (statNum && !reduceMotion) {
    const target = parseInt(statNum.getAttribute("data-count"), 10);
    const statEl = statNum.closest(".stat");
    const counterIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          counterIo.unobserve(entry.target);
          const start = performance.now();
          const dur = 1600;
          function frame(now) {
            const t = Math.min(1, (now - start) / dur);
            const v = Math.round(easeOutExpo(t) * target);
            statNum.textContent = String(v);
            if (t < 1) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        });
      },
      { threshold: 0.4 }
    );
    if (statEl) counterIo.observe(statEl);
  } else if (statNum) {
    statNum.textContent = statNum.getAttribute("data-count") || "0";
  }

  /* Contact email spotlight */
  const mail = document.querySelector(".contact__mail");
  if (mail && !reduceMotion) {
    mail.addEventListener(
      "pointermove",
      (e) => {
        const r = mail.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        mail.style.setProperty("--mx", x + "%");
        mail.style.setProperty("--my", y + "%");
      },
      { passive: true }
    );
  }

  /* Projects carousel */
  const carouselRoot = document.querySelector("[data-carousel]");
  const carouselTrack = document.getElementById("carouselTrack");
  const carouselPrev = document.getElementById("carouselPrev");
  const carouselNext = document.getElementById("carouselNext");
  if (carouselRoot && carouselTrack && carouselPrev && carouselNext) {
    const slides = carouselTrack.querySelectorAll(".carousel__slide");
    let index = 0;

    function visibleCount() {
      return window.innerWidth < 600 ? 1 : 2;
    }

    function maxIndex() {
      return Math.max(0, slides.length - visibleCount());
    }

    function slideStep() {
      if (!slides.length) return 0;
      const gapStr = getComputedStyle(carouselTrack).gap || "20px";
      const gap = parseFloat(gapStr) || 20;
      return slides[0].offsetWidth + gap;
    }

    function syncCarousel() {
      const mx = maxIndex();
      index = Math.min(Math.max(0, index), mx);
      const step = slideStep();
      carouselTrack.style.transform = `translate3d(-${index * step}px, 0, 0)`;
      carouselPrev.disabled = index <= 0;
      carouselNext.disabled = index >= mx;
    }

    carouselPrev.addEventListener("click", () => {
      index = Math.max(0, index - 1);
      syncCarousel();
    });
    carouselNext.addEventListener("click", () => {
      index = Math.min(maxIndex(), index + 1);
      syncCarousel();
    });

    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    
    carouselTrack.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      currentX = startX;
      isDragging = true;
      carouselTrack.style.transition = 'none';
    }, {passive: true});

    carouselTrack.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      currentX = e.touches[0].clientX;
      const diff = currentX - startX;
      const step = slideStep();
      const currentTranslate = -(index * step);
      carouselTrack.style.transform = `translate3d(${currentTranslate + diff}px, 0, 0)`;
    }, {passive: true});

    carouselTrack.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      carouselTrack.style.transition = ''; 
      const diff = currentX - startX;
      if (Math.abs(diff) > 40) { 
        if (diff > 0) {
          index = Math.max(0, index - 1);
        } else {
          index = Math.min(maxIndex(), index + 1);
        }
      }
      syncCarousel();
    });


    window.addEventListener(
      "resize",
      () => {
        requestAnimationFrame(syncCarousel);
      },
      { passive: true }
    );

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncCarousel);
    } else {
      window.addEventListener("load", syncCarousel, { once: true });
    }
    requestAnimationFrame(syncCarousel);
  }

  /* Language Switcher */
  const translations = {
    en: {
      nav_home: "Home",
      nav_projects: "Projects",
      nav_about: "About",
      nav_stack: "Stack",
      nav_contact: "Contact",
      hero_eyebrow: "Hey, I&rsquo;m Marcelo Andrade",
      hero_dev: "Developer",
      hero_back: "Back-end",
      hero_view: "View work",
      hero_contact: "Contact",
      hero_scroll: "Scroll",
      sec_projects: "Projects",
      proj_1_meta: "SaaS · Dashboard · UX/UI",
      proj_2_meta: "Bot · Telegram · Python",
      proj_3_meta: "Accounting · Web · Premium",
      proj_4_meta: "Beauty · Salon · Premium",
      sec_about: "About",
      about_text: "Hello, I am Marcelo, an Analysis and Systems Development student at Mackenzie, currently in my third semester.<br><br>I have focused my evolution on Back-end development, seeking to truly understand how systems work behind the scenes: logic, structure, and everything that supports a well-built application.<br><br>I have also been exploring the front-end, which helps me see development more completely and build better thought-out projects.<br><br>I am at the beginning of my journey, but with a clear vision: to constantly evolve, learn practically, and turn knowledge into increasingly solid projects.",
      sec_stack: "Stack",
      sec_contact: "Contact",
      theme_light: "Light",
      theme_dark: "Dark",
      theme_toggle_to_light: "Switch to light mode",
      theme_toggle_to_dark: "Switch to dark mode"
    },
    pt: {
      nav_home: "Início",
      nav_projects: "Projetos",
      nav_about: "Sobre",
      nav_stack: "Stack",
      nav_contact: "Contato",
      hero_eyebrow: "Olá, sou o Marcelo Andrade",
      hero_dev: "Desenvolvedor",
      hero_back: "Back-end",
      hero_view: "Ver projetos",
      hero_contact: "Contato",
      hero_scroll: "Rolar",
      sec_projects: "Projetos",
      proj_1_meta: "SaaS · Dashboard · UX/UI",
      proj_2_meta: "Bot · Telegram · Python",
      proj_3_meta: "Contabilidade · Web · Premium",
      proj_4_meta: "Beleza · Salão · Premium",
      sec_about: "Sobre",
      about_text: "Olá, eu sou o Marcelo, estudante de Análise e Desenvolvimento de Sistemas na Mackenzie, atualmente no terceiro semestre.<br><br>Tenho focado minha evolução no Back-end, buscando entender de verdade como os sistemas funcionam por trás: lógica, estrutura e tudo que sustenta uma aplicação bem construída.<br><br>Também venho explorando o front-end, o que me ajuda a enxergar o desenvolvimento de forma mais completa e construir projetos mais bem pensados.<br><br>Estou no começo da jornada, mas com uma visão clara: evoluir constantemente, aprender na prática e transformar conhecimento em projetos cada vez mais sólidos.",
      sec_stack: "Stack",
      sec_contact: "Contato",
      theme_light: "Claro",
      theme_dark: "Escuro",
      theme_toggle_to_light: "Mudar para modo claro",
      theme_toggle_to_dark: "Mudar para modo escuro"
    }
  };

  const langBtns = document.querySelectorAll(".lang-btn");
  const i18nElements = document.querySelectorAll("[data-i18n]");
  let currentLanguage =
    document.querySelector(".lang-btn.active")?.getAttribute("data-lang") || "en";

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function syncThemeToggle() {
    if (!themeToggle) return;
    const theme = currentTheme();
    const nextTheme = theme === "light" ? "dark" : "light";
    const langPack = translations[currentLanguage] || translations.en;

    if (themeToggleLabel) {
      themeToggleLabel.textContent =
        nextTheme === "light" ? langPack.theme_light : langPack.theme_dark;
    }

    themeToggle.setAttribute(
      "aria-label",
      nextTheme === "light"
        ? langPack.theme_toggle_to_light
        : langPack.theme_toggle_to_dark
    );
    themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  }

  function applyTheme(theme) {
    const nextTheme = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      // Ignore storage errors and keep the selected theme in memory.
    }

    syncThemeToggle();
  }

  function applyLanguage(lang) {
    if (!translations[lang]) return;

    currentLanguage = lang;
    root.setAttribute("lang", lang);

    langBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    i18nElements.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    syncThemeToggle();
  }

  if (langBtns.length) {
    langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        applyLanguage(lang);
      });
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme() === "light" ? "dark" : "light");
    });
  }

  applyLanguage(currentLanguage);
  syncThemeToggle();
})();
