import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const sections = ["hero", "profile", "experience", "education", "projects", "contact", "articles"] as const;

test.describe("home page", () => {
  test("todas as seções existem e estão visíveis", async ({ page }) => {
    await page.goto("/");
    for (const id of sections) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  });

  test("seções removidas não aparecem", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#skills")).toHaveCount(0);
  });

  test("e-mail é revelado ao clicar", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Mostrar e-mail" }).click();
    await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
  });

  test("footer exibe o ano atual", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(footer).toBeVisible();
    await expect(footer).toContainText(String(new Date().getFullYear()));
  });

  test("acessibilidade: sem violações axe", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
