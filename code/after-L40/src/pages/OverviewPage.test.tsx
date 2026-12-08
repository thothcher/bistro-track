import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useAuthStore } from "@/auth/authStore";
import { renderApp, signInAs } from "@/test/render";
import { OverviewPage } from "./OverviewPage";

describe("Overview", () => {
  it("shows the five numbers and the dishes ordered most", async () => {
    signInAs("manager");
    renderApp(<OverviewPage />);

    const numbers = await screen.findByRole("list", { name: "Key numbers" });
    expect(within(numbers).getByText("$2,309.50")).toBeInTheDocument();
    expect(within(numbers).getByText("27")).toBeInTheDocument(); // orders
    expect(within(numbers).getByText("22")).toBeInTheDocument(); // registered users

    const top = screen.getByRole("region", { name: "Ordered most" });
    const rows = within(top).getAllByRole("listitem");
    expect(rows).toHaveLength(5);
    expect(rows[0]).toHaveTextContent("Boeuf Bourguignon38×");
  });

  it("shows the server's answer when a guard was fooled", async () => {
    // a waiter who edited sessionStorage to say "admin": the guard believes it, the API does not
    signInAs("waiter");
    const session = useAuthStore.getState().session!;
    useAuthStore
      .getState()
      .login({ ...session, user: { ...session.user, role: "admin" } });

    renderApp(<OverviewPage />);

    expect(
      await screen.findByRole("heading", { name: "Managers only" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Your role is not allowed to see this.")).toBeInTheDocument();
    expect(screen.queryByText("$2,309.50")).not.toBeInTheDocument();
  });
});
