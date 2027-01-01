import { expect, test, type Locator, type Page } from "@playwright/test";
import { expectAccessible, open } from "./helpers";

test.use({ contextOptions: { reducedMotion: "reduce" } });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

test("dialog takes focus, keeps it, and gives it back", async ({ page }) => {
  await open(page, "/");
  await button(page, "Rename berth").click();
  const dialog = page.getByRole("dialog", { name: "Rename berth C5" });
  await expect(dialog).toBeVisible();
  await expectAccessible(page, true);
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate((node) => node.contains(document.activeElement) || document.activeElement?.hasAttribute("data-base-ui-focus-guard"))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button(page, "Rename berth")).toBeFocused();
  await button(page, "Rename berth").click();
  await dialog.getByLabel("Name").fill("C5a");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Berth renamed to C5a").first()).toBeVisible();
});

test("a failed confirmation stays open and says why", async ({ page }) => {
  await open(page, "/");
  await button(page, "See a failure").click();
  const dialog = page.getByRole("alertdialog");
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await dialog.getByRole("button", { name: "Remove berth" }).click();
  await expect(dialog.getByRole("alert")).toContainText("B10 has a boat arriving today");
  await expectAccessible(page, true);
});

test("menu, select and combobox work from the keyboard", async ({ page }) => {
  await open(page, "/");
  await button(page, "Berth actions").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menuitem", { name: "Rename" })).toBeFocused();
  await expectAccessible(page, true);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Link copied").first()).toBeVisible();
  await expect(button(page, "Berth actions")).toBeFocused();

  const select = page.getByRole("combobox", { name: "VHF channel" });
  await select.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("option", { name: "Channel 9" })).toBeFocused();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(select).toContainText("Channel 80");

  const combobox = page.getByRole("combobox", { name: "Boat" });
  await combobox.fill("sable");
  await expect(page.getByRole("option").first()).toBeVisible();
  await expectAccessible(page, true);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(combobox).toHaveValue("Sable Isle");
  await combobox.fill("zzz");
  await expect(page.getByText("No boat by that name")).toBeVisible();
});

test("menu opened from an icon button also has a tooltip", async ({ page }) => {
  await open(page, "/");
  await button(page, "More actions").hover();
  await expect(page.locator("[data-side]", { hasText: "More actions" }).first()).toBeVisible();
  await button(page, "More actions").click();
  await expect(page.getByRole("menuitem", { name: "Print berth card" })).toBeVisible();
});

test("command menu opens with the shortcut, filters and navigates", async ({ page }) => {
  await open(page, "/examples/today");
  await page.keyboard.press("ControlOrMeta+k");
  const input = page.getByRole("combobox", { name: "Find a boat, berth or page" });
  await expect(input).toBeFocused();
  await expectAccessible(page, true);
  await input.fill("halcyon, c1");
  await expect(page.getByRole("option")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Berth C1" })).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Berth C1" })).toContainText("Halden Freight");
  await expectAccessible(page, true);
  await page.goBack();
  await expect(page).toHaveURL(/today/);
});

test("tabs and segmented controls move with arrow keys", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("tab", { name: "Stay" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tab", { name: "Power" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByText("112.4 kWh since 1 May.")).toBeVisible();
  await button(page, "Dark").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("table sorts, selects and shows its other states", async ({ page }) => {
  await open(page, "/");
  const table = page.getByRole("table", { name: "Shore power readings" });
  await expect(table.getByRole("rowheader").first()).toHaveText("C1");
  await table.getByRole("button", { name: "Berth" }).click();
  await expect(table.getByRole("columnheader", { name: "Berth" })).toHaveAttribute("aria-sort", "ascending");
  await expect(table.getByRole("rowheader")).toHaveText(["A2", "B3", "B8", "C1"]);
  await expect(table.getByRole("checkbox", { name: "Select all on this page" })).toHaveAttribute("aria-checked", "mixed");
  await table.getByRole("checkbox", { name: "Select all on this page" }).click();
  await expect(table.locator("tbody [role=checkbox][aria-checked=true]")).toHaveCount(4);
  await button(page, "Empty").click();
  await expect(page.getByText("No readings yet")).toBeVisible();
});

test("chart reads values from the keyboard and as a table", async ({ page }) => {
  await open(page, "/examples/today");
  const chart = page.getByRole("slider", { name: /Depth over/ });
  await chart.focus();
  await page.keyboard.press("End");
  await expect(chart).toHaveAttribute("aria-valuetext", "00:00: 2.6 m");
  await page.keyboard.press("ArrowLeft");
  await expect(chart).toHaveAttribute("aria-valuetext", "23:45: 2.8 m");
  await page.getByText("Show as table").click();
  await expect(page.getByRole("row", { name: /13:30, Marguerite arrives/ })).toContainText("1.8 m");
});

test("today: resolving a task updates everything, and undo restores it", async ({ page }) => {
  await open(page, "/examples/today");
  await expect(page.getByText("Too shallow", { exact: true })).toBeVisible();
  await button(page, "Move to 15:00").click();
  await expect(page.getByRole("heading", { name: "2 things need you" })).toBeVisible();
  await expect(page.getByText("Too shallow", { exact: true })).toBeHidden();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByRole("heading", { name: "3 things need you" })).toBeVisible();
});

test("booking explains errors, saves the draft and completes", async ({ page }) => {
  await open(page, "/examples/booking");
  await button(page, "Continue to stay").click();
  await expect(page.getByLabel("Boat name", { exact: true })).toBeFocused();
  await expect(page.getByText("Enter the name on the hull")).toBeVisible();
  await expectAccessible(page, true);
  await page.getByRole("combobox").fill("fulm");
  await page.getByRole("option", { name: /Fulmar/ }).first().click();
  await expect(page.getByLabel("Owner or skipper")).toHaveValue("P. Lindqvist");
  await expect(page.getByText("Enter the name on the hull")).toBeHidden();
  await page.getByLabel(/Phone/).fill("123");
  await button(page, "Continue to stay").click();
  await expect(page.getByLabel(/Phone/)).toBeFocused();
  await page.getByLabel(/Phone/).fill("+31 (0)6 1234-5678");
  await page.reload();
  await expect(page.getByLabel(/Phone/)).toHaveValue("+31 (0)6 1234-5678");
  await button(page, "Continue to stay").click();
  await expect(page.getByRole("heading", { name: "When, and where?" })).toBeFocused();
  await button(page, "Continue to check").click();
  await expect(page.getByText("Choose a departure date")).toBeVisible();
  await page.getByLabel("Leaves").fill("2026-05-17");
  await page.getByRole("radio", { name: /^B/ }).first().click();
  await expectAccessible(page, true);
  await button(page, "Continue to check").click();
  await expect(page.getByRole("complementary", { name: "Booking summary" })).toContainText("€76.10"); // 8.9 m x 2.85 x 3
  await button(page, "Book berth").click();
  await expect(page.getByRole("heading", { name: /Fulmar is booked into B/ })).toBeFocused();
  await expectAccessible(page, true);
});

test("berths finds what fits and refuses what doesn't", async ({ page }) => {
  await open(page, "/examples/berths");
  const length = page.getByLabel("Boat length");
  await length.fill("9,5");
  await expect(page.getByText(/\d berths fit/)).toBeVisible();
  await length.fill("22");
  await expect(page.getByText("No free berth fits. The longest takes 15 m.")).toBeVisible();
  await length.fill("long");
  await expect(page.getByText("Enter the length in metres, such as 9.5")).toBeVisible();
});

test("today and the berth plan agree", async ({ page }) => {
  await open(page, "/examples/berths");
  for (const [berth, text] of [["A6", "Sanderling arrives today"], ["B10", "Aurelie arrives today"], ["C5", "Marguerite arrives today"], ["A2", "free"], ["B1", "free"]]) await expect(page.getByRole("button", { name: new RegExp(`^${berth}, ${text}`) })).toBeVisible();
  const free = await page.getByRole("button", { name: /^[ABC]\d+, free/ }).count();
  await expect(page.getByText(`${free} of 42 are free tonight.`)).toBeVisible();
  await open(page, "/examples/today");
  await expect(page.getByText(new RegExp(`See the ${free} free berths`))).toBeVisible();
  await expect(page.getByRole("listitem").filter({ hasText: "Sanderling" })).toContainText("A6");
});

test("invoices: overdue first, filter, remind, undo, pay", async ({ page }) => {
  await open(page, "/examples/invoices");
  const table = page.getByRole("table", { name: "Invoices" });
  await expect(table.getByRole("row").nth(1)).toContainText("Overdue");
  await table.locator("tbody [role=checkbox]").first().click();
  await button(page, "Remind 1 overdue").click();
  await expect(table.getByText("Today")).toHaveCount(1);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(table.getByText("Today")).toHaveCount(0);
  await page.getByLabel("Search invoices").fill("nobody");
  await expect(page.getByText("No invoices match “nobody”")).toBeVisible();
  await button(page, "Clear search and filters").click();
  await table.getByRole("rowheader").first().getByRole("button").click();
  await expect(page.getByRole("dialog")).toContainText("Charges");
  await expectAccessible(page, true);
  await page.getByRole("dialog").getByRole("button", { name: "Record payment" }).click();
  await page.getByLabel("Amount received, in euros").fill("1");
  await page.getByRole("dialog").getByRole("button", { name: "Record payment" }).click();
  await expect(page.getByText(/Part payments aren't supported/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("letters: shorten, stop, review and send", async ({ page }) => {
  await open(page, "/examples/letters");
  await button(page, "See who").click();
  await expect(page.getByText("Morwenna Pike, Little Auk")).toBeVisible();
  await expectAccessible(page, true);
  await page.keyboard.press("Escape");
  await button(page, "Make it shorter").click();
  await button(page, "Stop writing").click();
  await expect(page.getByText(/^Drafting assistant: Stopped/)).toBeVisible();
  await button(page, "Swap with previous version").click();
  await expect(page.getByRole("textbox", { name: "Letter" })).toHaveValue(/visiting boats/);
  await button(page, "Review and send").click();
  await expect(page.getByRole("dialog")).toContainText("can't be recalled");
  await expectAccessible(page, true);
  await button(page, "Send 18 emails").click();
  await expect(page.getByText("Sent to 18 berth holders today at 10:42.")).toBeVisible();
});

test("settings: unsaved state, validation, one-way action", async ({ page }) => {
  await open(page, "/examples/settings");
  await page.getByLabel("Reply address").fill("nope");
  await expect(page.getByText("Unsaved changes")).toBeVisible();
  await button(page, "Save changes").click();
  await expect(page.getByLabel("Reply address")).toBeFocused();
  await button(page, "Discard").click();
  await expect(page.getByLabel("Reply address")).toHaveValue("office@saltmere.example");
  await page.getByRole("switch", { name: "Evening summary" }).click();
  await expect(page.getByRole("switch", { name: "Evening summary" })).toBeChecked();
  await page.locator("input[type=file]").setInputFiles({ name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("x") });
  await expect(page.getByText("notes.txt isn't one of .pdf, .png")).toBeVisible();
  await button(page, "Close the season").click();
  await page.getByRole("alertdialog").getByRole("button", { name: "Close season" }).click();
  await expect(button(page, "Season closed")).toBeDisabled();
});

test("sign in: wrong password, then right", async ({ page }) => {
  await open(page, "/examples/sign-in");
  await button(page, "Sign in").click();
  await expect(page.getByLabel("Email")).toBeFocused();
  await page.getByLabel("Email").fill("edda@saltmere.example");
  await page.getByLabel("Password", { exact: true }).fill("wrong");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("alert")).toContainText("don't match");
  await page.getByLabel("Password", { exact: true }).fill("harbour");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Thursday 14 May" })).toBeFocused();
});

test("reduced motion removes movement", async ({ page }) => {
  await open(page, "/");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--duration-slow").trim())).toBe("1ms");
});

test("high contrast mode keeps every state visible", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari has no high contrast mode");
  await page.emulateMedia({ forcedColors: "active" });
  await open(page, "/");
  // The browser drops backgrounds here, so each of these must still differ from the page.
  const fill = (locator: Locator) => locator.evaluate((element) => getComputedStyle(element).backgroundColor);
  const canvas = await fill(page.locator("body").locator("xpath=.."));
  for (const locator of [button(page, "Book berth"), page.getByRole("radio", { name: /Metered/ }), page.getByRole("switch", { name: "Tide conflicts" }), page.getByRole("checkbox", { name: "Allow arrivals on Sundays" }), page.getByRole("progressbar", { name: "Importing berths" }).locator("[style*=width]").first(), page.getByRole("list", { name: /power/i }).locator("[style*=width]").first()]) expect(await fill(locator), String(locator)).not.toBe(canvas);
  expect(await fill(page.getByRole("radio", { name: "Flat rate" }))).toBe(canvas);
  await button(page, "Berth actions").click();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("[role=menuitem][data-highlighted]")).toHaveCSS("outline-style", "solid");
});

test("today: undoing one task leaves later ones resolved", async ({ page }) => {
  await open(page, "/examples/today");
  await button(page, "Mark as checked").click();
  await button(page, "Request papers").click();
  await expect(page.getByRole("heading", { name: "1 thing needs you" })).toBeVisible();
  await page.getByRole("dialog", { name: "A2 marked as checked" }).getByRole("button", { name: "Undo" }).click({ force: true });
  await expect(page.getByRole("heading", { name: "2 things need you" })).toBeVisible();
  await expect(button(page, "Mark as checked")).toBeVisible();
  await expect(button(page, "Request papers")).toBeHidden();
});

test("invoices: a stale or mistyped link still works", async ({ page }) => {
  await open(page, "/examples/invoices?page=99");
  await expect(page.getByText("31–38 of 38 invoices")).toBeVisible();
  await open(page, "/examples/invoices?status=nonsense&q=zzz");
  await expect(page.getByText("No invoices match “zzz”")).toBeVisible();
});

test("landing: draughts that never, sometimes and always fit", async ({ page }) => {
  await open(page, "/examples/landing");
  for (const [draught, text] of [["9", "Too deep for this entrance, even at high water"], ["2.7", "Can't enter from 11:10 to 15:36 or after 23:35"], ["1", "Can enter at any time today"], ["0", "Type a draught in metres, such as 2.1"]] as const) {
    await page.getByLabel("Try a draught").fill(draught);
    await expect(page.getByText(text)).toBeVisible();
  }
});

test("berths: only claims depth when a draught is given", async ({ page }) => {
  await open(page, "/examples/berths");
  await page.getByLabel("Boat length").fill("5");
  await expect(page.getByText("Add the draught to check the depth.")).toBeVisible();
  await page.getByLabel("Draught").fill("abc");
  await expect(page.getByText("Enter the draught in metres, such as 1.6")).toBeVisible();
  await page.getByLabel("Draught").fill("4");
  await expect(page.getByText("No free berth is long and deep enough.")).toBeVisible();
});

test("booking: keeps the berth picked on the plan, and refuses impossible input", async ({ page }) => {
  await open(page, "/examples/booking?berth=C8");
  await page.getByLabel("Boat name", { exact: true }).fill("Tern");
  await page.getByLabel("Owner or skipper").fill("Sam Reyes");
  await page.getByLabel("Length, in metres").fill("0");
  await page.getByLabel("Draught, in metres").fill("1");
  await button(page, "Continue to stay").click();
  await expect(page.getByText("Enter the length in metres, such as 9.5")).toBeVisible();
  await page.getByLabel("Length, in metres").fill("6");
  await button(page, "Continue to stay").click();
  await expect(page.getByRole("radio", { name: /^C8/ })).toBeChecked();
  await page.getByLabel("Arrives").fill("2020-01-01");
  await button(page, "Continue to check").click();
  await expect(page.getByText("Choose today or a later date")).toBeVisible();
  await button(page, "Back").click();
  await page.getByLabel("Draught, in metres").fill("9");
  await button(page, "Continue to stay").click();
  await page.getByLabel("Arrives").fill("2026-05-14");
  await page.getByLabel("Leaves").fill("2026-05-16");
  await button(page, "Continue to check").click();
  await expect(page.locator("[data-berths]")).toBeFocused();
});

test("the command menu never opens over a dialog", async ({ page }) => {
  await open(page, "/examples/settings");
  await button(page, "Close the season").click();
  await page.keyboard.press("ControlOrMeta+k");
  await expect(page.getByRole("combobox", { name: "Find a boat, berth or page" })).toHaveCount(0);
  await expect(page.getByRole("alertdialog")).toBeVisible();
});

test("focus is never hidden behind the phone bar", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari's Tab key skips buttons and links by default");
  await page.setViewportSize({ width: 800, height: 600 });
  for (const screen of ["settings", "booking", "invoices"]) {
    await open(page, `/examples/${screen}`);
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press("Tab");
      const hidden = await page.evaluate(() => {
        const element = document.activeElement!;
        const bar = [...document.querySelectorAll("nav")].find((nav) => getComputedStyle(nav).position === "fixed")!;
        return element !== document.body && !bar.contains(element) && element.getBoundingClientRect().top >= bar.getBoundingClientRect().top ? element.outerHTML.slice(0, 120) : null;
      });
      expect(hidden, screen).toBeNull();
    }
  }
});

test("removing an uploaded file keeps focus in place", async ({ page }) => {
  await open(page, "/");
  await button(page, "Remove site-map-2026.pdf").click();
  await expect(page.getByLabel("Insurance papers: choose files")).toBeFocused();
});
