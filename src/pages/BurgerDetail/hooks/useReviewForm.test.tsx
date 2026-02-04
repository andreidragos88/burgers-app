import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { FormEvent } from "react";
import { useReviewForm } from "./useReviewForm";

const mockOnSuccess = vi.fn();

const mockEvent = { preventDefault: vi.fn() } as unknown as FormEvent;

describe("useReviewForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns initial form data", () => {
    const { result } = renderHook(() =>
      useReviewForm({ burgerId: "burger-1" })
    );

    expect(result.current.formData).toEqual({
      taste: undefined,
      texture: undefined,
      visualPresentation: undefined,
      photo: undefined,
    });
    expect(result.current.isSubmitting).toBe(false);
  });

  it("updateField changes the specified field", () => {
    const { result } = renderHook(() =>
      useReviewForm({ burgerId: "burger-1" })
    );

    act(() => {
      result.current.updateField("taste", 5);
    });

    expect(result.current.formData.taste).toBe(5);
    expect(result.current.formData.texture).toBe(undefined);
  });

  it("handlePhotoUpload validates JPG files", () => {
    const { result } = renderHook(() =>
      useReviewForm({ burgerId: "burger-1" })
    );

    const mockJpgFile = new File([""], "test.jpg", { type: "image/jpeg" });
    
    act(() => {
      result.current.handlePhotoUpload(mockJpgFile);
    });

    expect(result.current.errors.photo).toBeUndefined();
  });

  it("handleSubmit validates form and calls onSuccess", async () => {
    const { result } = renderHook(() =>
      useReviewForm({ burgerId: "burger-1", onSuccess: mockOnSuccess })
    );

    act(() => {
      result.current.updateField("taste", 5);
      result.current.updateField("texture", 4);
      result.current.updateField("visualPresentation", 3);
    });

    act(() => {
      void result.current.handleSubmit(mockEvent);
    });

    await waitFor(() => {
      expect(result.current.isSubmitting).toBe(false);
    });

    expect(mockOnSuccess).toHaveBeenCalled();
  });

  it("resetForm clears form data back to initial state", () => {
    const { result } = renderHook(() =>
      useReviewForm({ burgerId: "burger-1" })
    );

    act(() => {
      result.current.updateField("taste", 5);
      result.current.handlePhotoUpload();
    });

    act(() => {
      result.current.resetForm();
    });

    expect(result.current.formData).toEqual({
      taste: undefined,
      texture: undefined,
      visualPresentation: undefined,
      photo: undefined,
    });
  });

  it("handleSubmit shows validation errors when fields are empty", async () => {
    const { result } = renderHook(() =>
      useReviewForm({ burgerId: "burger-1", onSuccess: mockOnSuccess })
    );

    await act(async () => {
      await result.current.handleSubmit(mockEvent);
    });

    expect(result.current.errors.taste).toBe("Please select a taste rating");
    expect(result.current.errors.texture).toBe("Please select a texture rating");
    expect(result.current.errors.visualPresentation).toBe("Please select a visual rating");
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  it("handlePhotoUpload shows error for non-JPG files", () => {
    const { result } = renderHook(() =>
      useReviewForm({ burgerId: "burger-1" })
    );

    const mockFile = new File([""], "test.png", { type: "image/png" });

    act(() => {
      result.current.handlePhotoUpload(mockFile);
    });

    expect(result.current.errors.photo).toBe("Only JPG files are allowed");
    expect(result.current.formData.photo).toBe(undefined);
  });
});
