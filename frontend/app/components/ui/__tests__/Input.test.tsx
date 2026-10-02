import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { createRef } from "react";
import { Input } from "../Input";

describe("Input component", () => {
  it("renders with placeholder and value", () => {
    render(<Input placeholder="Enter email" defaultValue="test@example.com" />);
    const input = screen.getByPlaceholderText("Enter email") as HTMLInputElement;
    expect(input.value).toBe("test@example.com");
  });

  it("renders label and associates with input", () => {
    render(<Input label="Email Address" id="email-field" />);
    expect(screen.getByLabelText("Email Address")).toBeInTheDocument();
  });

  it("displays error message when provided and applies error styles", () => {
    render(<Input id="password-field" label="Password" error="Password too short" />);
    expect(screen.getByText("Password too short")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toHaveClass("border-red-500");
  });

  it("displays helper text when no error is present", () => {
    render(<Input label="Username" helperText="Enter 3-15 alphanumeric characters" />);
    expect(screen.getByText("Enter 3-15 alphanumeric characters")).toBeInTheDocument();
  });

  it("handles user typing and onChange events", async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();
    render(<Input placeholder="Type here" onChange={handleChange} />);

    const input = screen.getByPlaceholderText("Type here");
    await user.type(input, "hello");
    expect(handleChange).toHaveBeenCalledTimes(5);
  });

  it("forwards ref to input element", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input ref={ref} placeholder="Ref test" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });
});
