import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";
import { useAuthStore } from "./auth/authStore";
import { PEOPLE } from "./test/handlers";
import { renderApp, signInAs } from "./test/render";

const location = () => screen.getByTestId("location").textContent;

async function fillLogin(email: string, password: string) {
  const user = userEvent.setup();
  await user.type(await screen.findByLabelText("E-mail"), email);
  await user.type(screen.getByLabelText("Password"), password);
  await user.click(screen.getByRole("button", { name: "Sign in" }));
}

describe("the doors of the back office", () => {
  it("sends a guest to the login page, and back to the page they asked for", async () => {
    renderApp(<App />, "/dishes");
    expect(
      await screen.findByRole("heading", { name: /back office/i }),
    ).toBeInTheDocument();
    expect(location()).toBe("/login");

    await fillLogin(PEOPLE.manager.email, PEOPLE.manager.password);

    expect(await screen.findByRole("heading", { name: "Dishes" })).toBeInTheDocument();
    expect(location()).toBe("/dishes");
  });

  it("says what went wrong when the password is wrong", async () => {
    renderApp(<App />, "/login");
    await fillLogin(PEOPLE.manager.email, "not-the-password");
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Wrong e-mail or password.",
    );
    expect(useAuthStore.getState().session).toBeNull();
  });

  it("checks the form before it asks the server", async () => {
    renderApp(<App />, "/login");
    await userEvent.setup().click(await screen.findByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Enter an e-mail address")).toBeInTheDocument();
    expect(screen.getByText("Enter the password")).toBeInTheDocument();
  });

  it("lets a waiter sign in, but not into the back office", async () => {
    renderApp(<App />, "/");
    await fillLogin(PEOPLE.waiter.email, PEOPLE.waiter.password);
    expect(
      await screen.findByRole("heading", { name: /for managers/i }),
    ).toBeInTheDocument();
    expect(location()).toBe("/forbidden");
    expect(screen.getByText(/giorgi@bistro.test \(waiter\)/)).toBeInTheDocument();
  });
});

describe("the frame (app shell)", () => {
  it("keeps the sidebar and the header while only the page changes", async () => {
    signInAs("manager");
    renderApp(<App />, "/");
    const nav = await screen.findByRole("navigation", { name: "Back office" });
    expect(await screen.findByRole("heading", { name: "Overview" })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: "Overview" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await userEvent.setup().click(within(nav).getByRole("link", { name: "Dishes" }));

    expect(await screen.findByRole("heading", { name: "Dishes" })).toBeInTheDocument();
    // the same sidebar element, still in the document: the frame was not drawn again
    expect(nav).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: "Dishes" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(nav).getByRole("link", { name: "Overview" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("shows a missing page inside the frame", async () => {
    signInAs("manager");
    renderApp(<App />, "/menu-that-is-not-there");
    expect(
      await screen.findByRole("heading", { name: "No page at this address" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Back office" })).toBeInTheDocument();
  });

  it("signs out from the menu: the session and the numbers are gone", async () => {
    signInAs("manager");
    const { queryClient } = renderApp(<App />, "/");
    expect(await screen.findByText("$2,309.50")).toBeInTheDocument();
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: /account: ana manager/i }));
    await user.click(await screen.findByRole("menuitem", { name: /sign out/i }));

    expect(await screen.findByLabelText("E-mail")).toBeInTheDocument();
    expect(useAuthStore.getState().session).toBeNull();
    expect(sessionStorage.getItem("bistro-admin.session")).not.toContain("access-");
    expect(queryClient.getQueryData(["admin", "dashboard"])).toBeUndefined();
  });
});
