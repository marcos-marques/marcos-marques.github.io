import { describe, it, expect } from "vitest";
import { articles } from "../../src/data/articles";
import { formatDate, formatMonth } from "../../src/lib/format";

describe("articles data", () => {
  it("está em ordem decrescente de data", () => {
    for (let i = 0; i < articles.length - 1; i++) {
      expect(articles[i].date >= articles[i + 1].date).toBe(true);
    }
  });

  it("datas no formato AAAA-MM-DD", () => {
    for (const a of articles) expect(a.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("format", () => {
  it("formatMonth", () => expect(formatMonth("2023-03")).toBe("mar/2023"));
  it("formatDate", () => expect(formatDate("2026-11-05")).toBe("5 nov 2026"));
});
