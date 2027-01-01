import { expect, test } from "@playwright/test";
import { expectAccessible, expectStrongContrast, open } from "./helpers";

/** Every screen, checked for errors, accessibility, reflow and touch size. */
const screens = ["/", ...["landing", "sign-in", "today", "berths", "booking", "invoices", "letters", "settings"].map((name) => `/examples/${name}`)];

for (const path of screens) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} is accessible in ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      const problems: string[] = [];
      page.on("console", (message) => ["error", "warning"].includes(message.type()) && problems.push(message.text()));
      page.on("pageerror", (error) => problems.push(error.message));
      await open(page, path);
      await expectAccessible(page);
      expect(problems).toEqual([]);
    });
  }

  test(`${path} reaches 7:1 when more contrast is asked for`, async ({ page }) => {
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme, contrast: "more", reducedMotion: "reduce" });
      await open(page, path);
      await expectStrongContrast(page);
    }
  });

  test(`${path} fits every width`, async ({ page }) => {
    // 320px is also a 1280px window at 400% zoom.
    for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      await open(page, path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test(`${path} has 44px touch targets`, async ({ browser, browserName }) => {
    test.skip(browserName === "firefox", "Playwright cannot emulate a phone in Firefox");
    const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const page = await phone.newPage();
    await open(page, path);
    const small = await page.evaluate(() => {
      const found: string[] = [];
      for (const element of document.querySelectorAll<HTMLElement>("button, a[href], input, textarea, summary, [role=checkbox], [role=radio], [role=switch]")) {
        const target = element.closest("label") ?? element;
        const box = target.getBoundingClientRect();
        if (box.width < 2 || element.closest(".sr-only, [aria-hidden=true]") || element.classList.contains("sr-only") || getComputedStyle(element).opacity === "0" || element.matches("input[aria-hidden]")) continue;
        const before = getComputedStyle(element, "::before");
        const extra = before.position === "absolute" && before.content !== "none" ? Math.max(0, -parseFloat(before.top)) * 2 : 0;
        // WCAG exempts links inside a sentence.
        if ((box.height + extra < 43.5 || (box.width + extra < 43.5 && !element.matches("a"))) && !(element.matches("a") && element.parentElement?.matches("p"))) found.push(`${element.tagName} "${(element.getAttribute("aria-label") ?? element.textContent ?? "").trim().slice(0, 40)}" ${Math.round(box.width)}x${Math.round(box.height + extra)}`);
      }
      return found;
    });
    await phone.close(); // left open, these slow Safari's engine until later tests time out
    expect(small).toEqual([]);
  });
}
