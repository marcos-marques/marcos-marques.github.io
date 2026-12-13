import { test, expect } from "@playwright/test";

test.describe("ações do perfil", () => {
  test("botões de PDF e compartilhar são acessíveis", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Baixar PDF" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Compartilhar" })).toBeVisible();
  });

  test("Baixar PDF abre o diálogo de impressão", async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { printed: number }).printed = 0;
      window.print = () => { (window as unknown as { printed: number }).printed++; };
    });
    await page.goto("/");
    await page.getByRole("button", { name: "Baixar PDF" }).click();
    expect(await page.evaluate(() => (window as unknown as { printed: number }).printed)).toBe(1);
  });

  test("usa a Web Share API quando disponível", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", {
        value: async (data: ShareData) => { (window as unknown as { shared: ShareData }).shared = data; },
      });
    });
    await page.goto("/");
    await page.getByRole("button", { name: "Compartilhar" }).click();
    const shared = await page.evaluate(() => (window as unknown as { shared: ShareData }).shared);
    expect(shared.url).toBe("https://marcos-marques.github.io/");
  });

  test("sem Web Share, copia o link e avisa", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", { value: undefined });
    });
    await page.goto("/");
    await page.getByRole("button", { name: "Compartilhar" }).click();
    await expect(page.getByRole("status")).toHaveText("Link copiado");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("https://marcos-marques.github.io/");
  });

  test("versão impressa: sem botões, duas colunas e e-mail visível", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    await page.emulateMedia({ media: "print" });
    await page.setViewportSize({ width: 700, height: 1000 });
    await expect(page.getByRole("button", { name: "Baixar PDF" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Compartilhar" })).toBeHidden();
    await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
    const columns = await page.locator(".resume").evaluate((el) => getComputedStyle(el).gridTemplateColumns);
    expect(columns.split(" ")).toHaveLength(2);
  });

  test("favicon usa a paleta do site", async ({ request }) => {
    const svg = await (await request.get("/favicon.svg")).text();
    expect(svg).toContain("#333336");
  });
});
