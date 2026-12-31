import { expect, test } from "@playwright/test";

const externalRequests = new WeakMap();

test.beforeEach(async ({ page, baseURL }) => {
  const requests = [];
  externalRequests.set(page, requests);
  page.on("request", (request) => {
    if (new URL(request.url()).origin !== baseURL) requests.push(request.url());
  });
  await page.route("**/*", (route) => {
    if (new URL(route.request().url()).origin === baseURL)
      return route.continue();
    return route.abort();
  });
});

test("homepage loads without JavaScript, console, CSP, or external-request errors", async ({
  page,
}) => {
  const pageErrors = [];
  const consoleErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".hero__avatar-img")
        .evaluate((image) => image.complete && image.naturalWidth > 0),
    )
    .toBe(true);
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
  expect(externalRequests.get(page)).toEqual([]);
});

test("navigation moves through each section", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  for (const section of ["projects", "about", "stack", "contact"]) {
    await nav.locator(`a[href="#${section}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${section}$`));
    await expect(page.locator(`#${section}`)).toBeAttached();
  }
});

test("language switches to Brazilian Portuguese and persists across reload", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "POR" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Desenvolvedor de software.",
  );
  await expect(page.locator(".skip-link")).toHaveText("Pular para o conteúdo");
  const portfolioCard = page.locator(".project").filter({
    has: page.getByRole("heading", {
      name: "Portfólio pessoal",
      exact: true,
    }),
  });
  await expect(
    portfolioCard.getByRole("link", { name: "Código-fonte" }),
  ).toHaveAttribute("href", "https://github.com/omarceloandradee/portfolio");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Desenvolvedor de software.",
  );

  await page.getByRole("button", { name: "ENG" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Software Developer.",
  );
  await expect(
    page
      .locator(".project")
      .filter({
        has: page.getByRole("heading", {
          name: "Personal portfolio",
          exact: true,
        }),
      })
      .getByRole("link", { name: "Source code" }),
  ).toHaveAttribute("href", "https://github.com/omarceloandradee/portfolio");
});

test("theme switches and persists across reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(
    page.getByRole("button", { name: "Switch to dark mode" }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("mobile menu closes on Escape and navigation restores focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const burger = page.getByRole("button", { name: "Open navigation" });
  await burger.click();
  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNav).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(mobileNav).toBeHidden();
  await expect(burger).toBeFocused();

  await burger.click();
  await mobileNav.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(mobileNav).toBeHidden();
  await expect(burger).toBeFocused();
});

test("skip link is first in keyboard order and focuses main content", async ({
  page,
}) => {
  await page.goto("/");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator("main")).toBeFocused();
});

test("technology tooltips are available from keyboard focus", async ({
  page,
}) => {
  await page.goto("/#stack");
  const python = page.locator('#stack .stack-logo[aria-label="Python"]');
  await python.focus();
  await expect(python).toBeFocused();
  const tooltip = page.locator('#stack li[data-tooltip="Python"]');
  await expect
    .poll(() =>
      tooltip.evaluate((item) => getComputedStyle(item, "::after").visibility),
    )
    .toBe("visible");
  expect(
    await tooltip.evaluate((item) => getComputedStyle(item, "::after").content),
  ).toBe('"Python"');
});

test("personal, professional, and integration projects and diagrams are present", async ({
  page,
}) => {
  await page.goto("/");
  for (const title of [
    "Novelo",
    "Task Reminder Bot 2.0",
    "Personal portfolio",
    "Kishima",
    "Torino EP",
    "ADB PRO",
    "Sylvania",
    "Vieira Costa",
    "Movimento das Dunas",
  ]) {
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toBeAttached();
  }
  await expect(
    page.getByRole("heading", { name: "eFormei + Kommo Integration" }),
  ).toBeAttached();
  await expect(
    page.getByRole("heading", { name: "Lead Capture Automation" }),
  ).toBeAttached();
  await expect(
    page.getByRole("heading", { name: "Sales Support Automation" }),
  ).toBeAttached();
  await expect(
    page.getByRole("img", { name: /eFormei connects/ }),
  ).toBeAttached();
  await expect(
    page.getByRole("img", { name: /Web form, received email/ }),
  ).toBeAttached();
  await expect(
    page.getByRole("img", { name: /WhatsApp through Salesbot/ }),
  ).toBeAttached();
});

test("all local images and font files load without external requests", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(async () => {
    const images = [...document.images];
    for (const image of images) {
      image.loading = "eager";
      image.scrollIntoView();
      await image.decode();
    }
    await Promise.all([
      document.fonts.load('700 16px "Anybody"'),
      document.fonts.load('400 16px "Outfit"'),
      document.fonts.load('400 16px "JetBrains Mono"'),
    ]);
  });
  const imageFailures = await page
    .locator("img")
    .evaluateAll((images) =>
      images
        .filter((image) => !image.complete || image.naturalWidth === 0)
        .map((image) => image.currentSrc),
    );
  expect(imageFailures).toEqual([]);
  const fontStatus = await page.evaluate(() =>
    ["Anybody", "Outfit", "JetBrains Mono"].map((family) => [
      family,
      document.fonts.check(`16px "${family}"`),
    ]),
  );
  expect(fontStatus).toEqual([
    ["Anybody", true],
    ["Outfit", true],
    ["JetBrains Mono", true],
  ]);
  expect(externalRequests.get(page)).toEqual([]);
});

test("has no horizontal page overflow at desktop, tablet, and mobile widths with overflow-x hidden disabled", async ({
  page,
}) => {
  await page.goto("/");
  for (const width of [1920, 1440, 1280, 768, 390]) {
    await page.setViewportSize({ width, height: width <= 768 ? 1024 : 900 });
    const result = await page.evaluate(async () => {
      const body = document.body;
      const root = document.documentElement;
      const previous = [body.style.overflowX, root.style.overflowX];
      body.style.setProperty("overflow-x", "visible", "important");
      root.style.setProperty("overflow-x", "visible", "important");
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      const viewportWidth = document.documentElement.clientWidth;
      const scrollWidth = Math.max(body.scrollWidth, root.scrollWidth);
      const offenders = [...body.querySelectorAll("*")]
        .map((element) => ({ element, rect: element.getBoundingClientRect() }))
        .filter(({ element, rect }) => {
          if (rect.width === 0 || rect.height === 0 || element.closest("svg"))
            return false;
          const style = getComputedStyle(element);
          return (
            style.position !== "fixed" &&
            (rect.left < -2 || rect.right > viewportWidth + 2)
          );
        })
        .slice(0, 12)
        .map(
          ({ element, rect }) =>
            `${element.tagName.toLowerCase()}.${String(element.className).replaceAll(" ", ".")} [${Math.round(rect.left)}, ${Math.round(rect.right)}]`,
        );
      body.style.overflowX = previous[0];
      root.style.overflowX = previous[1];
      return { viewportWidth, scrollWidth, offenders };
    });
    expect(
      result.scrollWidth,
      `Horizontal overflow at ${width}px: ${result.offenders.join(", ")}`,
    ).toBeLessThanOrEqual(result.viewportWidth + 1);
  }
});

test("project grids and integration diagrams fit their breakpoints in both languages and themes", async ({
  page,
}) => {
  await page.goto("/#projects");
  const grid = page.locator(".integration-cases__grid");
  const projectGrids = page.locator(".section--projects .project-grid");
  const widths = [
    320, 360, 375, 390, 393, 400, 412, 430, 440, 480, 600, 760, 761, 768, 1024,
    1280, 1440, 1920,
  ];

  for (const language of ["en", "pt"]) {
    await page.locator(`[data-lang="${language}"]`).click();

    for (const theme of ["dark", "light"]) {
      await page.evaluate((nextTheme) => {
        document.documentElement.dataset.theme = nextTheme;
      }, theme);

      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const gridResults = await projectGrids.evaluateAll((elements) =>
          elements.map((element) => {
            const type = element.classList.contains("integration-cases__grid")
              ? "integrations"
              : element.classList.contains("professional-projects__grid")
                ? "professional"
                : "personal";
            const gridWidth = element.getBoundingClientRect().width;
            const cards = [...element.querySelectorAll(":scope > .project")];
            const rects = cards.map((card) => card.getBoundingClientRect());
            const overflowing = cards.flatMap((card, cardIndex) => {
              const cardBounds = card.getBoundingClientRect();
              return [...card.querySelectorAll("*")]
                .map((child) => ({
                  child,
                  rect: child.getBoundingClientRect(),
                }))
                .filter(({ rect }) => rect.width > 0 && rect.height > 0)
                .filter(
                  ({ rect }) =>
                    rect.left < cardBounds.left - 1 ||
                    rect.right > cardBounds.right + 1 ||
                    rect.top < cardBounds.top - 1 ||
                    rect.bottom > cardBounds.bottom + 1,
                )
                .map(
                  ({ child, rect }) =>
                    `${cardIndex}:${child.tagName.toLowerCase()}.${String(child.className).replaceAll(" ", ".")}`,
                );
            });
            const mediaAspectRatios = cards.map((card) => {
              const media = card.querySelector(".project__media");
              const rect = media.getBoundingClientRect();
              return Math.abs(rect.width / rect.height - 16 / 9);
            });
            return {
              type,
              columns: new Set(rects.map((rect) => Math.round(rect.left))).size,
              overflowing,
              mediaAspectRatios,
              widthDifferences: rects.map((rect) =>
                Math.abs(rect.width - gridWidth),
              ),
            };
          }),
        );
        const result = await grid.evaluate((element) => {
          const cards = [...element.querySelectorAll(":scope > .project")];
          const diagramResults = cards.map((card, cardIndex) => {
            const diagram = card.querySelector(".integration-diagram");
            const bounds = diagram.getBoundingClientRect();
            const content = diagram.querySelector(
              ".integration-diagram__content",
            );
            const contentBounds = content.getBoundingClientRect();
            let flowBounds;
            if (diagram.classList.contains("integration-diagram--support")) {
              const flow = diagram.querySelector(".support-flow");
              const handoff = diagram.querySelector(".support-handoff");
              const flowRect = flow.getBoundingClientRect();
              const handoffRect = handoff.getBoundingClientRect();
              flowBounds = {
                left: Math.min(flowRect.left, handoffRect.left),
                right: Math.max(flowRect.right, handoffRect.right),
                top: Math.min(flowRect.top, handoffRect.top),
                bottom: Math.max(flowRect.bottom, handoffRect.bottom),
              };
            } else {
              flowBounds = diagram
                .querySelector(".architecture-flow, .pipeline-flow")
                .getBoundingClientRect();
            }
            const overflowing = [...diagram.querySelectorAll("*")]
              .map((child) => ({
                child,
                rect: child.getBoundingClientRect(),
              }))
              .filter(({ rect }) => rect.width > 0 && rect.height > 0)
              .filter(
                ({ rect }) =>
                  rect.left < bounds.left - 1 ||
                  rect.right > bounds.right + 1 ||
                  rect.top < bounds.top - 1 ||
                  rect.bottom > bounds.bottom + 1,
              )
              .map(
                ({ child, rect }) =>
                  `${child.tagName.toLowerCase()}.${String(child.className).replaceAll(" ", ".")} [${Math.round(rect.left - bounds.left)}, ${Math.round(rect.top - bounds.top)}]-[${Math.round(rect.right - bounds.left)}, ${Math.round(rect.bottom - bounds.top)}]`,
              );

            return {
              cardIndex,
              centered: {
                x:
                  (flowBounds.left + flowBounds.right) / 2 -
                  (contentBounds.left + contentBounds.right) / 2,
                y:
                  (flowBounds.top + flowBounds.bottom) / 2 -
                  (contentBounds.top + contentBounds.bottom) / 2,
              },
              bounds: {
                left: bounds.left,
                right: bounds.right,
                width: bounds.width,
              },
              overflowing,
            };
          });
          return { diagramResults };
        });

        for (const gridResult of gridResults) {
          const expectedColumns =
            width <= 760
              ? 1
              : gridResult.type === "integrations"
                ? width < 1200
                  ? 2
                  : 3
                : width <= 900
                  ? 2
                  : 3;
          expect(
            gridResult.columns,
            `${gridResult.type} at ${language}/${theme}, ${width}px should render ${expectedColumns} column(s)`,
          ).toBe(expectedColumns);
          if (width <= 760) {
            expect(
              gridResult.widthDifferences.every(
                (difference) => difference <= 1,
              ),
              `${gridResult.type} at ${language}/${theme}, ${width}px should use the full available mobile width`,
            ).toBe(true);
          }
        }
        expect(
          gridResults.flatMap((gridResult) => gridResult.overflowing),
          `${language}/${theme} at ${width}px has project content outside its card`,
        ).toEqual([]);
        const aspectRatios = gridResults.flatMap(
          (gridResult) => gridResult.mediaAspectRatios,
        );
        expect(
          aspectRatios.every((difference) => difference < 0.02),
          `${language}/${theme} at ${width}px changed a project cover from 16:9: ${aspectRatios}`,
        ).toBe(true);
        expect(
          result.diagramResults.filter(
            (diagram) =>
              Math.abs(diagram.centered.x) > 2 ||
              Math.abs(diagram.centered.y) > 2,
          ),
          `${language}/${theme} at ${width}px has a flow that is not centered in its diagram area`,
        ).toEqual([]);
        expect(
          result.diagramResults.filter((diagram) => diagram.overflowing.length),
          `${language}/${theme} at ${width}px has diagram children outside their media bounds: ${JSON.stringify(result.diagramResults)}`,
        ).toEqual([]);
      }
    }
  }
});

test("reduced-motion preference suppresses reveal animation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const reveal = page.locator(".anim-reveal").first();
  await expect(reveal).toHaveClass(/is-visible/);
  const animationDuration = await reveal.evaluate(
    (element) => getComputedStyle(element).animationDuration,
  );
  expect(Number.parseFloat(animationDuration)).toBeLessThan(0.001);
});

test("sitemap is well-formed and security headers are served in local tests", async ({
  page,
  request,
}) => {
  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBe(true);
  const sitemap = await sitemapResponse.text();
  const xmlIsValid = await page.evaluate((value) => {
    const document = new DOMParser().parseFromString(value, "application/xml");
    return (
      !document.querySelector("parsererror") &&
      document.documentElement.localName === "urlset"
    );
  }, sitemap);
  expect(xmlIsValid).toBe(true);

  const homepage = await request.get("/");
  expect(homepage.headers()["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(homepage.headers()["x-content-type-options"]).toBe("nosniff");
});

test("public static output does not expose repository and review files", async ({
  request,
}) => {
  for (const path of [
    "/README.md",
    "/package.json",
    "/vercel.json",
    "/scripts/build.mjs",
    "/tests/portfolio.spec.js",
    "/docs/publication-inventory.md",
    "/.github/workflows/ci.yml",
  ]) {
    const response = await request.get(path);
    expect(
      response.status(),
      `${path} should not be in the public output`,
    ).toBe(404);
  }
});
