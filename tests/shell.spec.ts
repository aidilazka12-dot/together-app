import { test, expect } from "@playwright/test";
for (const width of [360, 390, 768, 1440])
  test("shell " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 950 });
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const title = page.locator("h1");
    await expect(title).toContainText("Ardi");
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "test-results/home" + width + ".png" });
    await page.getByRole("button", { name: /Switch profile/ }).click();
    await expect(title).toContainText("Maya");
    for (const names of [
      ["Home", "Habits", "Stock", "Shop", "Review"],
      ["Beranda", "Kebiasaan", "Stok", "Belanja", "Ulasan"],
    ]) {
      for (const [i, name] of names.entries()) {
        await page.locator("nav").getByText(name, { exact: true }).click();
        await expect(title).toContainText(i ? name : "Maya");
        expect(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth &&
              Array.from(
                document.querySelectorAll<HTMLElement>("a,button"),
              ).every((x) => x.offsetWidth >= 44 && x.offsetHeight >= 44),
          ),
        ).toBeTruthy();
      }
      if (names[0] === "Home") {
        await page.getByLabel("Settings").click();
        for (const mode of ["Dark", "Light", "System"]) {
          await page.getByText(mode, { exact: true }).click();
          await expect(page.locator("body")).toHaveCSS(
            "background-color",
            mode === "Dark" ? "rgb(20, 34, 27)" : "rgb(237, 243, 238)",
          );
        }
        await page.emulateMedia({ colorScheme: "dark" });
        await page.getByText("Bahasa Indonesia").click();
        await page.reload();
        await expect(title).toHaveText("Pengaturan");
        await expect(page.locator("body")).toHaveCSS(
          "background-color",
          "rgb(20, 34, 27)",
        );
        await page.locator("header button").click();
        await page.locator("nav a").first().click();
        await expect(title).toHaveText("Halo, Maya!");
        await page.screenshot({ path: "test-results/dark" + width + ".png" });
      }
    }
  });
test("production isolation and worker", async ({ page }) => {
  await page.goto("http://localhost:4173/uat");
  await expect(page.locator("h1")).toContainText("Husband");
  await expect(page.locator("body")).not.toContainText("Ardi");
  await page.getByLabel("Settings").click();
  await expect(page.locator("body")).not.toContainText("UAT");
  expect(
    await page.evaluate(
      async () => (await navigator.serviceWorker.ready).active?.scriptURL,
    ),
  ).toContain("/sw.js");
});
test("uat", async ({ page }) => {
  await page.goto("/uat");
  await page.locator("select").first().selectOption("1");
  await page.locator("input").first().fill("example");
  await page.getByText("Reset sample profile").click();
  await page.reload();
  await expect(page.locator("p").first()).toContainText("Pass example");
  page.on("dialog", (d) => d.accept());
  await page.getByText("Full test reset").click();
  await expect(page.locator("p").first()).toContainText("Pending");
});
test("static UAT routes, dark contrast and worker separation", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    for (const [route, title] of Object.entries({
      "": "Hello, Ardi!",
      habits: "Habits",
      stock: "Stock",
      shop: "Shop",
      review: "Review",
      settings: "Settings",
      uat: "UAT Center",
    })) {
      const response = await page.goto("http://localhost:4174/" + route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(title);
      await page.reload();
      await expect(page.locator("h1")).toHaveText(title);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
    }
  }
  expect(
    await page.evaluate(async () => [
      ...(await caches.keys()),
      ...(await navigator.serviceWorker.getRegistrations()),
    ]),
  ).toEqual([]);
  const ratios = await page.evaluate(() => {
    const style = getComputedStyle(document.body);
    function lum(token: string) {
      const channels = style
        .getPropertyValue(token)
        .trim()
        .slice(1)
        .match(/../g)!
        .map((x) => parseInt(x, 16) / 255)
        .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    }
    return ["--ink", "--muted", "--accent"].flatMap((fg) =>
      ["--bg", "--card", "--selected"].map(
        (bg) => (lum(fg) + 0.05) / (lum(bg) + 0.05),
      ),
    );
  });
  console.log("Dark minimum", Math.min(...ratios));
  expect(Math.min(...ratios)).toBeGreaterThanOrEqual(4.5);
  await page.goto("http://localhost:4173/uat");
  await page.reload();
  await expect(page.locator("h1")).toContainText("Husband");
  expect(
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      return caches.keys();
    }),
  ).toEqual([]);
});
test("manual report gates and resets in isolated UAT", async ({ page }) => {
  await page.goto("http://localhost:4174/uat");
  const fields = page.locator("select");
  await expect(fields).toHaveCount(14);
  await expect(page.getByText("Report · Pending")).toBeVisible();
  for (let i = 0; i < 14; i++) {
    await expect(fields.nth(i)).toHaveValue("0");
    await fields.nth(i).selectOption(i < 12 ? "1" : "4");
  }
  await expect(page.getByText("Report · Pass")).toBeVisible();
  await fields.last().selectOption("3");
  await expect(page.getByText("Report · Fail")).toBeVisible();
  await fields.first().selectOption("2");
  await page.locator("input").first().fill("trial");
  await page.locator("header button").click();
  await page.getByText("Reset sample profile").click();
  await expect(page.locator("header button")).toContainText("Ardi");
  await page.reload();
  await expect(page.locator("p").first()).toContainText("Fail trial");
  await expect(fields.last()).toHaveValue("3");
  page.on("dialog", (d) => d.accept());
  await page.getByText("Full test reset").click();
  await page.reload();
  await expect(page.locator("input").first()).toHaveValue("");
  for (let i = 0; i < 14; i++) await expect(fields.nth(i)).toHaveValue("0");
});
