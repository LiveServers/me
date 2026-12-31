import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/\d\d:\d\d EAT/)).toBeAttached();
});
test("navigation, internal scroll, history and momentum", async ({ page }) => {
  await page.mouse.move(80, 320);
  await page.mouse.wheel(0, 120);
  await expect(page).toHaveURL(/#experience$/);
  await page.mouse.wheel(0, 110);
  await expect(page).toHaveURL(/#experience$/);
  await page.keyboard.press("PageDown");
  await expect
    .poll(() => page.locator("#experience").evaluate((p) => p.scrollTop))
    .toBeGreaterThan(0);
  await expect(page).toHaveURL(/#experience$/);
  await page.keyboard.press("End");
  await expect(page).toHaveURL(/#articles$/);
  await page.goBack();
  await expect(page).toHaveURL(/#experience$/);
  await page.goForward();
  await expect(page).toHaveURL(/#articles$/);
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowDown");
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator(".slide[inert]")).toHaveCount(3);
});
test("touch on a large screen", async ({ page }) => {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: true });
  for (const y of [500, 420, 300, 200]) {
    await session.send("Input.dispatchTouchEvent", {
      type: y === 500 ? "touchStart" : "touchMove",
      touchPoints: [{ x: 120, y }],
    });
  }
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(page).toHaveURL(/#experience$/);
});
test("project and archive controls", async ({ page }) => {
  await page.getByText("Explore my work").click();
  await page.getByRole("button", { name: /Featured.*Luku/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.press("End");
  await page.getByRole("button", { name: "Medium", exact: true }).click();
  await page.getByRole("searchbox").fill("weather");
  await expect(page.locator("#articles a.row")).toHaveCount(1);
});
for (const width of [390, 768, 1440])
  test("responsive at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator("h1")).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
    await page
      .locator("header")
      .getByRole("button", { name: "Let’s connect" })
      .click();
    const dialog = page.getByRole("dialog");
    const close = dialog.getByRole("button", { name: "Close", exact: true });
    const title = await dialog.getByRole("heading", { level: 2 }).boundingBox();
    const button = await close.boundingBox();
    expect(button!.y).toBeCloseTo(title!.y, 0);
    expect(button!.x).toBeGreaterThan(title!.x + title!.width);
    await close.click();
    await expect(dialog).toBeHidden();
    if (width <= 900) {
      await expect(page.locator(".slide[inert]")).toHaveCount(0);
      await page.getByLabel("Sections", { exact: true }).click();
      await page
        .getByRole("navigation", { name: "", exact: true })
        .getByText("Projects")
        .click();
      await expect(page.locator("#projects")).toBeInViewport();
    }
    await page.getByLabel("Toggle theme").click();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
