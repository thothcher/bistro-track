import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useAuthStore } from "@/auth/authStore";
import { OrderRow } from "@/components/OrderRow";
import { DishGrid } from "@/components/DishGrid";
import { coqAuVin, queueOrder } from "@/test/fixtures";
import { renderWithProviders } from "@/test/render";

// Security Day (L39): the promises we checked by hand, written down so nobody breaks them later.
const PAYLOAD = '<img src="x" onerror="alert(1)">';

describe("text from outside stays text", () => {
  it("shows a guest name with HTML in it as letters on the kitchen ticket", () => {
    // Anyone can register with this display name, and the kitchen staff will see it
    render(<OrderRow order={queueOrder(1, "PENDING", PAYLOAD)} onAdvance={() => {}} />);

    expect(screen.getByText(PAYLOAD)).toBeInTheDocument(); // the guest sees the characters
    expect(document.querySelector("img")).toBeNull(); // and the browser built no <img>
  });

  it("shows a dish description with HTML in it as letters", () => {
    const evil = { ...coqAuVin, description: `Slow-cooked. ${PAYLOAD}` };
    renderWithProviders(<DishGrid dishes={[evil]} cardHeading="h2" />);

    expect(screen.getByText(`Slow-cooked. ${PAYLOAD}`)).toBeInTheDocument();
    expect(document.querySelector('img[src="x"]')).toBeNull(); // only the dish photo is an <img>
  });
});

describe("where the token lives", () => {
  const session = {
    token: "header.payload.signature",
    user: { email: "maia@example.com", displayName: "Maia", role: "student" as const },
  };

  it("keeps the session in sessionStorage, never in localStorage", () => {
    useAuthStore.getState().login(session);

    expect(sessionStorage.getItem("bistro.session")).toContain("header.payload.signature");
    expect(localStorage.getItem("bistro.session")).toBeNull();
  });

  it("removes the copy that older versions left in localStorage", async () => {
    localStorage.setItem("bistro.session", JSON.stringify({ state: { session } }));
    vi.resetModules(); // load the store again, as on the first visit after a deploy
    await import("@/auth/authStore");

    expect(localStorage.getItem("bistro.session")).toBeNull();
  });
});
