import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { useMutation } from "./useMutation";

describe("useMutation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("does not execute automatically on mount", () => {
    const mockMutationFn = vi.fn().mockResolvedValue({ success: true });

    const { result } = renderHook(() => useMutation(mockMutationFn));

    expect(result.current.isLoading).toBe(false);
    expect(result.current.data).toBeNull();
    expect(mockMutationFn).not.toHaveBeenCalled();
  });

  it("executes mutation when mutate is called", async () => {
    const mockMutationFn = vi.fn().mockResolvedValue({ id: 1, name: "test" });

    const { result } = renderHook(() => useMutation(mockMutationFn));

    await act(async () => {
      await result.current.mutate({ name: "test" });
    });

    await waitFor(() => {
      expect(result.current.data).toEqual({ id: 1, name: "test" });
    });

    expect(mockMutationFn).toHaveBeenCalledWith({ name: "test" });
    expect(mockMutationFn).toHaveBeenCalledTimes(1);
  });

  it("passes multiple arguments to mutation function", async () => {
    const mockMutationFn = vi.fn().mockResolvedValue({ success: true });

    const { result } = renderHook(() => useMutation(mockMutationFn));

    await act(async () => {
      await result.current.mutate("arg1", "arg2", 123);
    });

    expect(mockMutationFn).toHaveBeenCalledWith("arg1", "arg2", 123);
  });

  it("sets isLoading to true during mutation", async () => {
    const mockMutationFn = vi.fn(
      () => new Promise(resolve => setTimeout(() => resolve({ data: "test" }), 100))
    );

    const { result } = renderHook(() => useMutation(mockMutationFn));

    expect(result.current.isLoading).toBe(false);

    act(() => {
      void result.current.mutate();
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it("handles errors correctly", async () => {
    const error = new Error("Mutation failed");
    const mockMutationFn = vi.fn().mockRejectedValue(error);

    const { result } = renderHook(() => useMutation(mockMutationFn));

    await act(async () => {
      try {
        await result.current.mutate();
      } catch (err) {
        // Expected to throw
      }
    });

    await waitFor(() => {
      expect(result.current.error).toEqual(error);
      expect(result.current.isLoading).toBe(false);
    });
  });

  it("converts non-Error objects to Error", async () => {
    const mockMutationFn = vi.fn().mockRejectedValue("String error");

    const { result } = renderHook(() => useMutation(mockMutationFn));

    await act(async () => {
      try {
        await result.current.mutate();
      } catch (err) {
        // Expected
      }
    });

    await waitFor(() => {
      expect(result.current.error).toBeInstanceOf(Error);
      expect(result.current.error?.message).toBe("String error");
    });
  });

  it("clears error on new mutation", async () => {
    const error = new Error("First error");
    const mockMutationFn = vi
      .fn()
      .mockRejectedValueOnce(error)
      .mockResolvedValueOnce({ data: "success" });

    const { result } = renderHook(() => useMutation(mockMutationFn));

    // First call - error
    await act(async () => {
      try {
        await result.current.mutate();
      } catch (err) {
        // Expected
      }
    });

    await waitFor(() => {
      expect(result.current.error).toEqual(error);
    });

    // Second call - success
    await act(async () => {
      await result.current.mutate();
    });

    await waitFor(() => {
      expect(result.current.data).toEqual({ data: "success" });
      expect(result.current.error).toBeNull();
    });
  });

  it("resets state when reset is called", async () => {
    const mockMutationFn = vi.fn().mockResolvedValue({ data: "test" });

    const { result } = renderHook(() => useMutation(mockMutationFn));

    await act(async () => {
      await result.current.mutate();
    });

    await waitFor(() => {
      expect(result.current.data).toEqual({ data: "test" });
    });

    act(() => {
      result.current.reset();
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });

  it("returns the mutated data from mutate", async () => {
    const mockData = { id: 1, name: "Created" };
    const mockMutationFn = vi.fn().mockResolvedValue(mockData);

    const { result } = renderHook(() => useMutation(mockMutationFn));

    let returnedData;
    await act(async () => {
      returnedData = await result.current.mutate({ name: "Create" });
    });

    expect(returnedData).toEqual(mockData);
  });

  it("can be called multiple times", async () => {
    const mockMutationFn = vi
      .fn()
      .mockResolvedValueOnce({ id: 1 })
      .mockResolvedValueOnce({ id: 2 });

    const { result } = renderHook(() => useMutation(mockMutationFn));

    await act(async () => {
      await result.current.mutate({ name: "First" });
    });

    expect(result.current.data).toEqual({ id: 1 });

    await act(async () => {
      await result.current.mutate({ name: "Second" });
    });

    expect(result.current.data).toEqual({ id: 2 });
    expect(mockMutationFn).toHaveBeenCalledTimes(2);
  });
});
