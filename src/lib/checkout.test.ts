import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { checkoutUrl, HOTMART_CHECKOUT_URL } from "./checkout";

describe("checkoutUrl", () => {
  test("sem parâmetros usa o checkout oficial", () => {
    assert.equal(checkoutUrl(""), HOTMART_CHECKOUT_URL);
  });
  test("repassa UTMs e mantém off=ymr6ub01", () => {
    const u = new URL(checkoutUrl("?utm_source=ig&utm_campaign=lanc&fbclid=abc"));
    assert.equal(u.origin + u.pathname, "https://pay.hotmart.com/L108268270M");
    assert.equal(u.searchParams.get("off"), "ymr6ub01");
    assert.equal(u.searchParams.get("utm_source"), "ig");
    assert.equal(u.searchParams.get("fbclid"), "abc");
  });
  test("parâmetros externos não trocam a oferta nem levam dados pessoais", () => {
    const u = new URL(checkoutUrl("?off=outra&email=a@b.com&name=x"));
    assert.equal(u.searchParams.get("off"), "ymr6ub01");
    assert.equal(u.searchParams.has("email"), false);
    assert.equal(u.searchParams.has("name"), false);
  });
});
