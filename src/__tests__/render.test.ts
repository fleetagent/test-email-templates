import { describe, it, expect } from "vitest";
import { renderTemplate } from "../render";

describe("renderTemplate", () => {
  it("renders welcome template", () => {
    const html = renderTemplate("welcome", { name: "Alice", loginUrl: "https://example.com" });
    expect(html).toContain("Alice");
    expect(html).toContain("https://example.com");
  });

  it("throws for unknown template", () => {
    expect(() => renderTemplate("nonexistent", {})).toThrow("Template not found");
  });

  it("renders order-confirmation", () => {
    const html = renderTemplate("order-confirmation", {
      name: "Bob",
      orderId: "ORD-123",
      total: "$49.99",
    });
    expect(html).toContain("ORD-123");
    expect(html).toContain("$49.99");
  });
});
