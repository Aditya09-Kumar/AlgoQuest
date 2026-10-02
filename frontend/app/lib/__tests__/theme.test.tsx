import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { ThemeProvider, useTheme } from "../theme";

vi.mock("~/lib/analytics", () => ({
  AnalyticsEvent: { THEME_CHANGED: "theme_changed" },
  track: vi.fn(),
}));

function TestConsumer() {
  const { theme, setTheme, colorMode, toggleColorMode } = useTheme();
  return (
    <div>
      <span data-testid="theme-val">{theme}</span>
      <span data-testid="colormode-val">{colorMode}</span>
      <button onClick={() => setTheme("rose")}>Set Rose</button>
      <button onClick={toggleColorMode}>Toggle Mode</button>
    </div>
  );
}

describe("ThemeProvider and useTheme", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-color-mode");
  });

  it("throws error if useTheme used outside ThemeProvider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<TestConsumer />)).toThrow(
      "useTheme must be used within a ThemeProvider"
    );
    consoleError.mockRestore();
  });

  it("provides default theme and colorMode and updates DOM attributes", () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );
    expect(screen.getByTestId("theme-val").textContent).toBe("red-500");
    expect(screen.getByTestId("colormode-val").textContent).toBe("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("red-500");
    expect(document.documentElement.getAttribute("data-color-mode")).toBe("dark");
  });

  it("allows setting theme and persists to localStorage", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );

    await user.click(screen.getByText("Set Rose"));
    expect(screen.getByTestId("theme-val").textContent).toBe("rose");
    expect(localStorage.getItem("algoquest-theme")).toBe("rose");
    expect(document.documentElement.getAttribute("data-theme")).toBe("rose");
  });

  it("allows toggling color mode and persists to localStorage", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );

    await user.click(screen.getByText("Toggle Mode"));
    expect(screen.getByTestId("colormode-val").textContent).toBe("light");
    expect(localStorage.getItem("algoquest-color-mode")).toBe("light");
    expect(document.documentElement.getAttribute("data-color-mode")).toBe("light");

    await user.click(screen.getByText("Toggle Mode"));
    expect(screen.getByTestId("colormode-val").textContent).toBe("dark");
    expect(localStorage.getItem("algoquest-color-mode")).toBe("dark");
  });

  it("loads stored theme and colorMode from localStorage", () => {
    localStorage.setItem("algoquest-theme", "crimson");
    localStorage.setItem("algoquest-color-mode", "light");

    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );

    expect(screen.getByTestId("theme-val").textContent).toBe("crimson");
    expect(screen.getByTestId("colormode-val").textContent).toBe("light");
  });
});
