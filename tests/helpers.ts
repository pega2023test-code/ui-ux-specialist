import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export async function open(page: Page, path: string) {
  await page.goto(`/#${path}`);
  await page.locator("h1").first().waitFor();
}
/** Floating layers render at the end of <body> by design, so skip the "inside a landmark" rule while one is open.
 * Base UI's focus guards are skipped too: in Safari they are unnamed buttons on purpose, so VoiceOver can reach them. */
export async function expectAccessible(page: Page, layer = false) {
  const { violations } = await new AxeBuilder({ page }).exclude("[data-base-ui-focus-guard]").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).disableRules(layer ? ["region"] : []).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 4).map((n) => `${n.target} ${n.failureSummary?.split("\n")[1] ?? ""}`).join(" | ")}`)).toEqual([]);
}
/** Text at 7:1, or 4.5:1 when large. */
export async function expectStrongContrast(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withRules(["color-contrast-enhanced"]).analyze();
  expect(violations.flatMap((v) => v.nodes.slice(0, 6).map((n) => `${n.target} ${n.failureSummary?.split("\n")[1] ?? ""}`))).toEqual([]);
}
