import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import type { Burger } from "@/types";

vi.mock("@/services/burgersService", () => ({
  burgersService: {
    fetchBurgers: vi.fn(),
  },
}));

import { useBurgers } from "./useBurgers";
import { burgersService } from "@/services/burgersService";

const mockFetchBurgers = vi.mocked(burgersService.fetchBurgers);

const mockBurgers: Burger[] = Array.from({ length: 30 }, (_, i) => ({
  id: `burger-${i + 1}`,
  restaurantId: `restaurant-${(i % 5) + 1}`,
  name: `Burger ${i + 1}`,
  image: `https://example.com/burger${i + 1}.jpg`,
}));

describe("useBurgers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("loads first page of burgers on mount", async () => {
    mockFetchBurgers.mockResolvedValueOnce(mockBurgers.slice(0, 10));

    const { result } = renderHook(() => useBurgers());

    await waitFor(() => {
      expect(result.current.burgers).toHaveLength(10);
    });

    expect(result.current.hasMore).toBe(true);
    expect(result.current.isLoading).toBe(false);
    expect(mockFetchBurgers).toHaveBeenCalledWith(0);
  });

  it("loads more burgers when loadMore is called", async () => {
    mockFetchBurgers
      .mockResolvedValueOnce(mockBurgers.slice(0, 10))
      .mockResolvedValueOnce(mockBurgers.slice(10, 20));

    const { result } = renderHook(() => useBurgers());

    await waitFor(() => {
      expect(result.current.burgers).toHaveLength(10);
    });

    await act(async () => {
      await result.current.loadMore();
    });

    await waitFor(() => {
      expect(result.current.burgers).toHaveLength(20);
    });

    expect(mockFetchBurgers).toHaveBeenCalledWith(0);
    expect(mockFetchBurgers).toHaveBeenCalledWith(1);
  });

  it("sets hasMore to false when no more burgers", async () => {
    mockFetchBurgers
      .mockResolvedValueOnce(mockBurgers.slice(0, 10))
      .mockResolvedValueOnce([]);

    const { result } = renderHook(() => useBurgers());

    await waitFor(() => {
      expect(result.current.burgers).toHaveLength(10);
    });

    await act(async () => {
      await result.current.loadMore();
    });

    await waitFor(() => {
      expect(result.current.hasMore).toBe(false);
    });
  });

  it("does not load more when already loading", async () => {
    let resolveFirst: (value: Burger[]) => void;
    const firstPromise = new Promise<Burger[]>((resolve) => {
      resolveFirst = resolve;
    });

    mockFetchBurgers.mockReturnValueOnce(firstPromise);

    const { result } = renderHook(() => useBurgers());

    await waitFor(() => {
      expect(mockFetchBurgers).toHaveBeenCalledTimes(1);
    });

    act(() => {
      void result.current.loadMore();
      void result.current.loadMore();
    });

    expect(mockFetchBurgers).toHaveBeenCalledTimes(1);

    resolveFirst!(mockBurgers.slice(0, 10));

    await waitFor(() => {
      expect(result.current.burgers).toHaveLength(10);
    });

    expect(mockFetchBurgers).toHaveBeenCalledTimes(1);
  });

  it("does not load more when hasMore is false", async () => {
    mockFetchBurgers
      .mockResolvedValueOnce(mockBurgers.slice(0, 10))
      .mockResolvedValueOnce([]);

    const { result } = renderHook(() => useBurgers());

    await waitFor(() => {
      expect(result.current.burgers).toHaveLength(10);
    });

    await act(async () => {
      await result.current.loadMore();
    });

    await waitFor(() => {
      expect(result.current.hasMore).toBe(false);
    });

    const callCountBefore = mockFetchBurgers.mock.calls.length;

    act(() => {
      void result.current.loadMore();
      void result.current.loadMore();
    });

    expect(mockFetchBurgers).toHaveBeenCalledTimes(callCountBefore);
  });
});
