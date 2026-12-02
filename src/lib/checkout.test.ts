import { describe, expect, test } from "bun:test";
import { checkoutUrl, HOTMART_CHECKOUT_URL } from "./checkout";

describe("checkoutUrl", () => {
  test("sem parâmetros usa o checkout oficial", () => {
    expect(checkoutUrl("")).toBe(HOTMART_CHECKOUT_URL);
  });
  test("repassa UTMs e mantém off=ymr6ub01", () => {
    const u = new URL(checkoutUrl("?utm_source=ig&utm_campaign=lanc&fbclid=abc"));
    expect(u.origin + u.pathname).toBe("https://pay.hotmart.com/L108268270M");
    expect(u.searchParams.get("off")).toBe("ymr6ub01");
    expect(u.searchParams.get("utm_source")).toBe("ig");
    expect(u.searchParams.get("fbclid")).toBe("abc");
  });
  test("parâmetros externos não trocam a oferta nem levam dados pessoais", () => {
    const u = new URL(checkoutUrl("?off=outra&email=a@b.com&name=x"));
    expect(u.searchParams.get("off")).toBe("ymr6ub01");
    expect(u.searchParams.has("email")).toBe(false);
    expect(u.searchParams.has("name")).toBe(false);
  });
});
