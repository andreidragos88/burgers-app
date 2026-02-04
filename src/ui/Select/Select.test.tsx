import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Select } from "./Select";

describe("Select", () => {
  it("renders children options", () => {
    render(
      <Select label="Test Select">
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </Select>
    );

    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
  });

  it("renders with label", () => {
    render(
      <Select label="Test Label">
        <option value="1">Option 1</option>
      </Select>
    );

    expect(screen.getByText("Test Label")).toBeInTheDocument();
  });

  it("renders without label", () => {
    render(
      <Select>
        <option value="1">Option 1</option>
      </Select>
    );

    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();
  });

  it("displays required indicator when required", () => {
    render(
      <Select label="Required Field" required>
        <option value="1">Option 1</option>
      </Select>
    );

    const required = screen.getByText("*");
    expect(required).toHaveAttribute("aria-hidden", "true");
  });

  it("uses provided id", () => {
    render(
      <Select id="custom-id" label="Test">
        <option value="1">Option 1</option>
      </Select>
    );

    const select = screen.getByRole("combobox");
    expect(select).toHaveAttribute("id", "custom-id");

    const label = screen.getByText("Test");
    expect(label).toHaveAttribute("for", "custom-id");
  });

  it("generates unique id when not provided", () => {
    const { container } = render(
      <>
        <Select label="First">
          <option value="1">Option 1</option>
        </Select>
        <Select label="Second">
          <option value="2">Option 2</option>
        </Select>
      </>
    );

    const selects = container.querySelectorAll("select");
    expect(selects[0].id).toBeTruthy();
    expect(selects[1].id).toBeTruthy();
    expect(selects[0].id).not.toBe(selects[1].id);
  });

  it("applies custom className", () => {
    render(
      <Select className="custom-class">
        <option value="1">Option 1</option>
      </Select>
    );

    const select = screen.getByRole("combobox");
    expect(select).toHaveClass("custom-class");
  });

  it("handles value prop", () => {
    render(
      <Select value="2">
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </Select>
    );

    const select = screen.getByRole<HTMLSelectElement>("combobox");
    expect(select.value).toBe("2");
  });

  it("calls onChange when selection changes", () => {
    const handleChange = vi.fn();

    render(
      <Select onChange={handleChange}>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </Select>
    );

    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "2" } });

    expect(handleChange).toHaveBeenCalled();
  });
});
