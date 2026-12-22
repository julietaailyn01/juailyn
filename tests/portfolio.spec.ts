import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const locale of ["es", "en"]) {
  for (const route of [
    "",
    "/projects/clara",
    "/projects/ailyn-labs",
    "/projects/undav-oceba",
    "/cv",
  ]) {
    test(locale + route + " responsive and accessible", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto("/" + locale + route);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toBeVisible();
      for (const width of [1440, 768, 390]) {
        await page.setViewportSize({ width, height: 900 });
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
        for (const image of await page.locator("main img").all()) {
          await image.scrollIntoViewIfNeeded();
          await expect
            .poll(() =>
              image.evaluate((el) => (el as HTMLImageElement).naturalWidth),
            )
            .toBeGreaterThan(0);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: `review/${locale}${route.replaceAll("/", "-") || "-home"}-${width}.png`,
          fullPage: true,
          animations: "disabled",
        });
      }
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        result.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
      expect(errors).toEqual([]);
      if (route === "/projects/clara") {
        await expect(page.locator("video")).toHaveAttribute(
          "src",
          "/clara/clara-demo-" + locale + ".mp4",
        );
        await expect(page.locator(".gallery img")).toHaveCount(10);
        const media = await page.request.get(`/clara/clara-demo-${locale}.mp4`);
        expect(media.ok()).toBeTruthy();
        expect(media.headers()["content-type"]).toContain("video/mp4");
        expect(
          (await page.request.get(`/clara/clara-demo-${locale}.vtt`)).ok(),
        ).toBeTruthy();
      }
      if (route === "/cv") {
        const pdf = await page.request.get(
          "/cv/julieta-mosquera-" + locale + ".pdf",
        );
        expect(pdf.ok()).toBeTruthy();
        expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
      }
    });
  }
}
test("language and theme persist; avatar follows pointer and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/es");
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect
    .poll(() =>
      page
        .locator(".avatar")
        .evaluate((e) => (e as HTMLElement).style.getPropertyValue("--eye-x")),
    )
    .not.toBe("");
  await page.mouse.move(100, 200);
  await expect
    .poll(() =>
      page
        .locator(".avatar")
        .evaluate((e) =>
          parseFloat((e as HTMLElement).style.getPropertyValue("--eye-x")),
        ),
    )
    .toBeLessThan(-1);
  await page.getByRole("button", { name: "Alternar tema oscuro" }).click();
  const theme = await page.locator("html").getAttribute("data-theme");
  await page.getByRole("link", { name: "Cambiar a inglés" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", theme!);
  const darkAccessibility = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(darkAccessibility.violations.map((v) => v.id)).toEqual([]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".avatar")).toHaveCSS("transform", "none");
  await page.getByRole("link", { name: "View résumé" }).click();
  await expect(page).toHaveURL(/\/en\/cv$/);
});
