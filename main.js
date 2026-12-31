(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.querySelector("[data-theme-label]");
  const languageButtons = document.querySelectorAll("[data-lang]");
  const textNodes = document.querySelectorAll("[data-i18n]");
  const burger = document.getElementById("navBurger");
  const mobileNav = document.getElementById("mobileNav");
  const professionalSection = document.querySelector(".professional-projects");
  const professionalCases = document.getElementById("professionalCases");

  const copy = {
    en: {
      nav_home: "Home",
      nav_projects: "Projects",
      nav_about: "About",
      nav_stack: "Technologies",
      nav_contact: "Contact",
      hero_greeting: "Hi, I'm Marcelo Andrade.",
      hero_title_start: "Software",
      hero_title_accent: "Developer.",
      hero_description:
        "I build web applications, integrations, and automations to solve real-world business problems.",
      hero_view: "View projects",
      hero_contact: "Contact",
      sec_projects: "Projects",
      personal_projects: "Personal projects",
      project_novelo_type: "Marketing reporting",
      project_novelo_description:
        "A platform for managing and publishing marketing reports.",
      project_bot_type: "Telegram task management",
      project_bot_description:
        "Task management and automated reminders through Telegram.",
      project_portfolio: "Personal portfolio",
      project_portfolio_type: "Professional website",
      project_portfolio_description:
        "A website presenting my work, projects, and professional profile.",
      project_code: "Source code",
      project_demo: "Live demo",
      project_telegram: "Open on Telegram",
      professional_projects: "Professional projects",
      professional_projects_context:
        "Selected work delivered in professional contexts.",
      visit_website: "Visit website",
      kishima_type: "Full-stack development",
      kishima_description:
        "Multipage industrial website with a quote request system and form processing through a custom backend.",
      kishima_visit: "Visit website - Kishima",
      kishima_image_alt:
        "Kishima industrial website featuring a large machine tool",
      torino_type: "Corporate website",
      torino_description:
        "Commercial website with an equipment catalog, product filters, and integrated lead-generation forms.",
      torino_visit: "Visit website - Torino EP",
      torino_image_alt: "Torino EP equipment website featuring a forklift",
      adbpro_type: "Industrial website",
      adbpro_description:
        "Multipage website presenting products by industrial segment and quote request forms.",
      adbpro_visit: "Visit website - ADB PRO",
      adbpro_image_alt:
        "ADB PRO industrial website featuring an aerial view of its factory",
      sylvania_type: "Commercial website",
      sylvania_description:
        "Professional lighting website with a product catalog and structured pages for SEO and commercial lead generation.",
      sylvania_visit: "Visit website - Sylvania",
      sylvania_image_alt:
        "Sylvania lighting website featuring illuminated city buildings",
      vieira_type: "Landing pages",
      vieira_description:
        "Lead-generation pages for public procurement services and BNDES consulting, with integrated forms.",
      vieira_visit: "Visit website - Vieira Costa",
      vieira_image_alt:
        "Vieira Costa website for public procurement consulting featuring a judge's gavel",
      dunas_type: "Landing page",
      dunas_description:
        "Landing page presenting a book, its author, and corporate talks, with an integrated contact form.",
      dunas_visit: "Visit website - Movimento das Dunas",
      dunas_image_alt:
        "Movimento das Dunas book and corporate talks website over a desert landscape",
      integration_cases_title: "Integrations & automation",
      integration_cases_intro:
        "Solutions developed for systems integration and business process automation.",
      eformei_case_title: "eFormei + Kommo Integration",
      eformei_case_type: "Back-end and systems integration",
      eformei_case_description:
        "Middleware development for data synchronization, asynchronous processing, record reconciliation, and automated CRM data updates.",
      eformei_diagram_alt:
        "Architecture: eFormei connects through Node.js and Express middleware to Kommo, with Redis connected below.",
      diagram_middleware: "Middleware",
      diagram_architecture: "SYSTEM ARCHITECTURE",
      diagram_form_platform: "Web forms",
      diagram_webhook: "Webhook",
      diagram_rest_api: "REST API",
      lead_capture_case_title: "Lead Capture Automation",
      lead_capture_case_type: "Forms and CRM integration",
      lead_capture_case_description:
        "Integration of web forms with a CRM through structured email processing, automating lead creation and business information entry.",
      lead_capture_diagram_alt:
        "Web form, received email, parser processing, and lead creation in the CRM.",
      diagram_lead_pipeline: "LEAD CAPTURE PIPELINE",
      diagram_form: "Form",
      diagram_received_email: "Email received",
      diagram_parser: "Parser",
      diagram_structured_data: "Structured data",
      diagram_lead_created: "Lead created",
      web_forms_tech: "Web Forms",
      sales_support_case_title: "Sales Support Automation",
      sales_support_case_type: "Chatbots and process automation",
      sales_support_case_description:
        "Development of automated WhatsApp support workflows with data collection and validation, lead qualification, and handoff to human agents.",
      sales_support_diagram_alt:
        "WhatsApp through Salesbot qualification to Kommo CRM, then handoff to human support.",
      diagram_sales_flow: "SALES SUPPORT FLOW",
      diagram_qualified: "Qualified",
      diagram_human_support: "Human support",
      novelo_demo_label: "Open the Novelo demo",
      novelo_image_alt:
        "Novelo sign-in screen with its report dashboard illustration",
      task_reminder_image_alt:
        "Blue and green Task Reminder logo with a clock and check mark",
      portfolio_image_alt:
        "Screenshot of the portfolio hero with Marcelo's portrait, software developer heading, and project and contact buttons",
      hero_image_alt:
        "Portrait of Marcelo Andrade showing his face and shoulders",
      about_image_alt: "Portrait of Marcelo Andrade framed through the torso",
      sec_about: "About",
      about_p1:
        "I am in my final semester of Systems Analysis and Development at Mackenzie Presbyterian University, with hands-on experience in web development, systems integration, and process automation.",
      about_p2:
        "My professional experience includes building digital solutions for businesses, working with web applications, APIs, databases, and CRM platforms.",
      about_p3:
        "In my personal projects, I also explore application architecture, security, automated testing, version control, and software deployment.",
      about_p4:
        "I am especially interested in software engineering, artificial intelligence, and automation, and in building solutions that connect technology with real business needs.",
      about_p5:
        "I am a self-directed learner who values continuous learning. I expand my knowledge through technical documentation, independent study, and hands-on projects. I use AI-assisted tools to support research and development, with an emphasis on software quality and solution validation.",
      sec_stack: "Technologies",
      stack_aria_label: "Technologies",
      stack_java_label: "Java",
      sec_contact: "Contact",
      theme_light: "Light",
      theme_dark: "Dark",
      theme_toggle_to_light: "Switch to light mode",
      theme_toggle_to_dark: "Switch to dark mode",
      document_title: "Marcelo Andrade — Software Developer",
      document_description:
        "Marcelo Andrade is a software developer building web applications, integrations, and automations for real-world business problems.",
      menu_open: "Open navigation",
      menu_close: "Close navigation",
      nav_label: "Primary navigation",
      mobile_nav_label: "Mobile navigation",
    },
    pt: {
      nav_home: "Início",
      nav_projects: "Projetos",
      nav_about: "Sobre",
      nav_stack: "Tecnologias",
      nav_contact: "Contato",
      hero_greeting: "Olá, eu sou Marcelo Andrade.",
      hero_title_start: "Desenvolvedor de",
      hero_title_accent: "software.",
      hero_description:
        "Desenvolvo aplicações web, integrações e automações para resolver problemas reais de negócio.",
      hero_view: "Ver projetos",
      hero_contact: "Contato",
      sec_projects: "Projetos",
      personal_projects: "Projetos autorais",
      project_novelo_type: "Relatórios de marketing",
      project_novelo_description:
        "Plataforma para gestão e publicação de relatórios de marketing.",
      project_bot_type: "Gestão de tarefas via Telegram",
      project_bot_description:
        "Gerenciamento de tarefas e lembretes automatizados pelo Telegram.",
      project_portfolio: "Portfólio pessoal",
      project_portfolio_type: "Website profissional",
      project_portfolio_description:
        "Site de apresentação profissional e dos meus projetos.",
      project_code: "Código-fonte",
      project_demo: "Demonstração",
      project_telegram: "Abrir no Telegram",
      professional_projects: "Projetos profissionais",
      professional_projects_context:
        "Trabalhos selecionados realizados no contexto profissional.",
      visit_website: "Visitar site",
      integration_cases_title: "Integra\u00e7\u00f5es e automa\u00e7\u00f5es",
      integration_cases_intro:
        "Solu\u00e7\u00f5es desenvolvidas para integra\u00e7\u00e3o de sistemas e automa\u00e7\u00e3o de processos empresariais.",
      eformei_case_title: "Integra\u00e7\u00e3o eFormei + Kommo",
      eformei_case_type: "Back-end e integra\u00e7\u00e3o de sistemas",
      eformei_case_description:
        "Desenvolvimento de middleware para sincroniza\u00e7\u00e3o, processamento ass\u00edncrono, reconcilia\u00e7\u00e3o de registros e atualiza\u00e7\u00e3o automatizada de informa\u00e7\u00f5es no CRM.",
      eformei_diagram_alt:
        "Arquitetura: eFormei conectado ao Kommo por middleware em Node.js e Express, com Redis conectado abaixo.",
      diagram_middleware: "Middleware",
      diagram_architecture: "ARQUITETURA DO SISTEMA",
      diagram_form_platform: "Formul\u00e1rios web",
      diagram_webhook: "Webhook",
      diagram_rest_api: "API REST",
      lead_capture_case_title:
        "Automa\u00e7\u00e3o de capta\u00e7\u00e3o de leads",
      lead_capture_case_type: "Integra\u00e7\u00e3o de formul\u00e1rios e CRM",
      lead_capture_case_description:
        "Integra\u00e7\u00e3o de formul\u00e1rios web com o CRM por meio de processamento estruturado de e-mails, automatizando a cria\u00e7\u00e3o de leads e o preenchimento de informa\u00e7\u00f5es comerciais.",
      lead_capture_diagram_alt:
        "Formul\u00e1rio web, recebimento de e-mail, processamento pelo parser e cria\u00e7\u00e3o do lead no CRM.",
      diagram_lead_pipeline: "FLUXO DE CAPTA\u00c7\u00c3O",
      diagram_form: "Formul\u00e1rio",
      diagram_received_email: "E-mail recebido",
      diagram_parser: "Parser",
      diagram_structured_data: "Dados estruturados",
      diagram_lead_created: "Lead criado",
      web_forms_tech: "Formul\u00e1rios web",
      sales_support_case_title: "Automa\u00e7\u00e3o de atendimento comercial",
      sales_support_case_type: "Chatbots e automa\u00e7\u00e3o de processos",
      sales_support_case_description:
        "Desenvolvimento de fluxos automatizados de atendimento pelo WhatsApp, com coleta e valida\u00e7\u00e3o de informa\u00e7\u00f5es, qualifica\u00e7\u00e3o de contatos e encaminhamento ao atendimento humano.",
      sales_support_diagram_alt:
        "WhatsApp pelo Salesbot para qualifica\u00e7\u00e3o, Kommo CRM e encaminhamento ao atendimento humano.",
      diagram_sales_flow: "FLUXO DE ATENDIMENTO",
      diagram_qualified: "Qualificado",
      diagram_human_support: "Atendimento humano",
      kishima_type: "Desenvolvimento full-stack",
      kishima_description:
        "Site industrial multipáginas com sistema de solicitação de orçamentos e processamento de formulários em backend próprio.",
      kishima_visit: "Visitar site - Kishima",
      kishima_image_alt:
        "Site industrial da Kishima com imagem de uma máquina-ferramenta de grande porte",
      torino_type: "Website institucional",
      torino_description:
        "Site comercial com catálogo de equipamentos, filtros de produtos e formulários integrados para captação de contatos.",
      torino_visit: "Visitar site - Torino EP",
      torino_image_alt:
        "Site de equipamentos Torino EP com imagem de uma empilhadeira",
      adbpro_type: "Website industrial",
      adbpro_description:
        "Site multipáginas com apresentação de produtos por segmento industrial e formulários de solicitação de orçamentos.",
      adbpro_visit: "Visitar site - ADB PRO",
      adbpro_image_alt:
        "Site industrial da ADB PRO com vista aérea de sua fábrica",
      sylvania_type: "Website comercial",
      sylvania_description:
        "Site de iluminação profissional com catálogo de produtos e páginas estruturadas para SEO e captação comercial.",
      sylvania_visit: "Visitar site - Sylvania",
      sylvania_image_alt:
        "Site da Sylvania sobre iluminação com imagem de edifícios urbanos iluminados",
      vieira_type: "Landing pages",
      vieira_description:
        "Páginas de captação comercial para serviços de licitações públicas e consultoria BNDES, com formulários integrados.",
      vieira_visit: "Visitar site - Vieira Costa",
      vieira_image_alt:
        "Site da Vieira Costa para consultoria em licitações públicas com imagem de um martelo de juiz",
      dunas_type: "Landing page",
      dunas_description:
        "Página de apresentação de livro, autora e palestras corporativas, com formulário de contato integrado.",
      dunas_visit: "Visitar site - Movimento das Dunas",
      dunas_image_alt:
        "Site Movimento das Dunas sobre livro e palestras corporativas com paisagem de dunas",
      novelo_demo_label: "Abrir a demonstração do Novelo",
      novelo_image_alt:
        "Tela de acesso do Novelo com uma ilustração do painel de relatórios",
      task_reminder_image_alt:
        "Logotipo azul e verde do Task Reminder com um relógio e uma marca de conclusão",
      portfolio_image_alt:
        "Captura da hero do portfólio com o retrato de Marcelo, título de desenvolvedor de software e botões de projetos e contato",
      hero_image_alt:
        "Retrato de Marcelo Andrade com enquadramento do rosto e dos ombros",
      about_image_alt:
        "Retrato de Marcelo Andrade com enquadramento até o tronco",
      sec_about: "Sobre mim",
      about_p1:
        "Estou no último semestre de Análise e Desenvolvimento de Sistemas na Universidade Presbiteriana Mackenzie, com experiência prática em desenvolvimento web, integração de sistemas e automação de processos.",
      about_p2:
        "Minha trajetória profissional envolve a criação de soluções digitais para empresas, trabalhando com aplicações web, APIs, bancos de dados e plataformas de CRM.",
      about_p3:
        "Nos meus projetos autorais, também exploro arquitetura de aplicações, segurança, testes automatizados, versionamento e implantação de software.",
      about_p4:
        "Tenho interesse especial em engenharia de software, inteligência artificial e automação, buscando desenvolver soluções que conectem tecnologia às necessidades reais dos negócios.",
      about_p5:
        "Tenho um perfil autodidata e valorizo o aprendizado contínuo. Busco ampliar meus conhecimentos por meio de documentação técnica, estudos e projetos práticos. Utilizo ferramentas de inteligência artificial como apoio à pesquisa e ao desenvolvimento, com atenção à qualidade e à validação das soluções implementadas.",
      sec_stack: "Tecnologias",
      stack_aria_label: "Tecnologias",
      stack_java_label: "Java",
      sec_contact: "Contato",
      theme_light: "Claro",
      theme_dark: "Escuro",
      theme_toggle_to_light: "Mudar para tema claro",
      theme_toggle_to_dark: "Mudar para tema escuro",
      document_title: "Marcelo Andrade — Desenvolvedor de software",
      document_description:
        "Marcelo Andrade é desenvolvedor de software e cria aplicações web, integrações e automações para resolver problemas reais de negócio.",
      menu_open: "Abrir navegação",
      menu_close: "Fechar navegação",
      nav_label: "Navegação principal",
      mobile_nav_label: "Navegação móvel",
    },
  };

  let language =
    document.querySelector(".lang-btn.active")?.dataset.lang || "en";
  try {
    const savedLanguage = localStorage.getItem("portfolio-language");
    if (copy[savedLanguage]) language = savedLanguage;
  } catch (_) {}

  function syncTheme() {
    const light = root.dataset.theme === "light";
    const next = light ? "dark" : "light";
    const t = copy[language];
    themeToggle?.setAttribute(
      "aria-label",
      next === "light" ? t.theme_toggle_to_light : t.theme_toggle_to_dark,
    );
    themeToggle?.setAttribute("aria-pressed", String(light));
    if (themeLabel)
      themeLabel.textContent = next === "light" ? t.theme_light : t.theme_dark;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", light ? "#f3f7fb" : "#131315");
  }

  function applyLanguage(nextLanguage) {
    if (!copy[nextLanguage]) return;
    language = nextLanguage;
    try {
      localStorage.setItem("portfolio-language", language);
    } catch (_) {}
    root.lang = language === "pt" ? "pt-BR" : "en";
    const skipLink = document.querySelector(".skip-link");
    if (skipLink)
      skipLink.textContent =
        language === "pt" ? "Pular para o conte\u00fado" : "Skip to content";
    const shareImageAlt =
      language === "pt"
        ? "Retrato de Marcelo Andrade na apresenta\u00e7\u00e3o do portf\u00f3lio profissional"
        : "Portrait of Marcelo Andrade on his professional portfolio";
    document
      .querySelector('meta[property="og:image:alt"]')
      ?.setAttribute("content", shareImageAlt);
    document
      .querySelector('meta[name="twitter:image:alt"]')
      ?.setAttribute("content", shareImageAlt);
    document.title = copy[language].document_title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", copy[language].document_description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", copy[language].document_title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", copy[language].document_description);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute("content", copy[language].document_title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute("content", copy[language].document_description);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute("content", language === "pt" ? "pt_BR" : "en_US");
    textNodes.forEach((node) => {
      const value = copy[language][node.dataset.i18n];
      if (value) node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
      const value = copy[language][node.dataset.i18nAriaLabel];
      if (value) node.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-i18n-tooltip]").forEach((node) => {
      const value = copy[language][node.dataset.i18nTooltip];
      if (value) node.dataset.tooltip = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
      const value = copy[language][node.dataset.i18nAlt];
      if (value) node.setAttribute("alt", value);
    });
    languageButtons.forEach((button) => {
      const active = button.dataset.lang === language;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const navLabel = language === "pt" ? copy.pt.nav_label : copy.en.nav_label;
    document.querySelector(".nav")?.setAttribute("aria-label", navLabel);
    mobileNav?.setAttribute(
      "aria-label",
      language === "pt" ? copy.pt.mobile_nav_label : copy.en.mobile_nav_label,
    );
    burger?.setAttribute(
      "aria-label",
      mobileNav?.hidden ? copy[language].menu_open : copy[language].menu_close,
    );
    syncTheme();
  }

  languageButtons.forEach((button) =>
    button.addEventListener("click", () => applyLanguage(button.dataset.lang)),
  );
  themeToggle?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch (_) {}
    syncTheme();
  });

  function closeMenu(restoreFocus = false) {
    if (!mobileNav || !burger) return;
    mobileNav.hidden = true;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", copy[language].menu_open);
    if (restoreFocus) burger.focus({ preventScroll: true });
  }

  burger?.addEventListener("click", () => {
    if (!mobileNav) return;
    const opening = mobileNav.hidden;
    mobileNav.hidden = !opening;
    burger.setAttribute("aria-expanded", String(opening));
    burger.setAttribute(
      "aria-label",
      opening ? copy[language].menu_close : copy[language].menu_open,
    );
  });
  mobileNav
    ?.querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", () => closeMenu(true)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileNav && !mobileNav.hidden)
      closeMenu(true);
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      if (link.classList.contains("skip-link"))
        target.focus({ preventScroll: true });
      const headerHeight =
        document.querySelector(".site-header")?.offsetHeight || 0;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
      history.replaceState(null, "", link.getAttribute("href"));
    });
  });

  const header = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll("[data-nav]");
  const sections = [...document.querySelectorAll("[data-section]")];
  let scrollQueued = false;
  function updateNavigation() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      scrollQueued = false;
      const y = window.scrollY;
      header?.classList.toggle("is-pill", y > 50);
      const probe = y + window.innerHeight * 0.35;
      let current = sections[0];
      sections.forEach((section) => {
        if (section.offsetTop <= probe) current = section;
      });
      navLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${current?.id}`)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }
  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation, { passive: true });
  updateNavigation();

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const revealItems = document.querySelectorAll(".anim-reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    revealItems.forEach((item) => item.classList.add("is-ready"));
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );
    revealItems.forEach((item) => {
      item.classList.add("is-ready");
      observer.observe(item);
    });
  }

  document.getElementById("year").textContent = String(
    new Date().getFullYear(),
  );
  if (professionalSection && professionalCases) {
    professionalSection.hidden = professionalCases.childElementCount === 0;
  }
  applyLanguage(language);
})();
