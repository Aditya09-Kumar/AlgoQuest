import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Toaster } from "../Toast";
import { ToastProvider, useToast } from "~/lib/toast";

function ToastTrigger() {
  const { success, error } = useToast();
  return (
    <div>
      <button onClick={() => success("Action completed successfully")}>Show Success</button>
      <button onClick={() => error("Something failed")}>Show Error</button>
    </div>
  );
}

describe("Toaster and useToast", () => {
  it("throws error when useToast used outside ToastProvider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<ToastTrigger />)).toThrow("useToast must be used within ToastProvider");
    consoleError.mockRestore();
  });

  it("renders toaster and shows success toast on trigger", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <ToastTrigger />
        <Toaster />
      </ToastProvider>
    );

    await user.click(screen.getByText("Show Success"));
    expect(screen.getByText("Action completed successfully")).toBeInTheDocument();
  });

  it("shows error toast and dismisses when close icon clicked", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <ToastTrigger />
        <Toaster />
      </ToastProvider>
    );

    await user.click(screen.getByText("Show Error"));
    expect(screen.getByText("Something failed")).toBeInTheDocument();

    const dismissBtn = screen.getByRole("button", { name: "Dismiss notification" });
    await user.click(dismissBtn);
    expect(screen.queryByText("Something failed")).toBeNull();
  });
});
