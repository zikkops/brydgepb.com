import { describe, expect, it } from "vitest";
import { orderMessage, orderReference, whatsappLink } from "./whatsapp";

const customer = { name: "Test Person", phone: "+961 70 123 456", city: "Achrafieh", address: "Street 1, Building 2", notes: "" };

describe("orderMessage", () => {
  it("lists every line with the box-discounted price and the total", () => {
    const text = orderMessage(
      "BRY-261027-AB12",
      [
        { name: "Crispy Almond", unitPrice: 30, quantity: 2 },
        { name: "Crispy Strawberry", unitPrice: 30, quantity: 1 },
      ],
      customer,
      "USD",
    );
    expect(text).toContain("(BRY-261027-AB12)");
    expect(text).toContain("• 2 × Crispy Almond: $56"); // 3 boxes: $2 off each
    expect(text).toContain("• 1 × Crispy Strawberry: $28");
    expect(text).toContain("Box discount: −$6");
    expect(text).toContain("Total: $84");
    expect(text).toContain("Address: Street 1, Building 2");
    expect(text).not.toContain("Notes:");
  });

  it("leaves out the discount line for a single box", () => {
    const text = orderMessage("BRY-1", [{ name: "Crispy Almond", unitPrice: 30, quantity: 1 }], { ...customer, notes: "Call first" }, "USD");
    expect(text).not.toContain("Box discount");
    expect(text).toContain("Total: $30");
    expect(text).toContain("Notes: Call first");
  });
});

describe("links and references", () => {
  it("encodes the message into a wa.me link for the Brydge number", () => {
    expect(whatsappLink("Hi & bye")).toBe("https://wa.me/96179392092?text=Hi%20%26%20bye");
  });
  it("makes references like BRY-YYMMDD-XXXX", () => {
    expect(orderReference(new Date(2026, 9, 27))).toMatch(/^BRY-261027-[A-Z0-9]{4}$/);
  });
});
