import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, renderHook, act } from "@testing-library/react";
import { useInfiniteScroll } from "./useInfiniteScroll";

interface SentinelProps {
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  rootMargin?: string;
}

const Sentinel = (props: SentinelProps) => {
  const ref = useInfiniteScroll(props);
  return <div ref={ref} data-testid="sentinel" />;
};

const mockObserve = vi.fn();
const mockDisconnect = vi.fn();
let capturedCallback: IntersectionObserverCallback;

beforeEach(() => {
  mockObserve.mockClear();
  mockDisconnect.mockClear();

  vi.stubGlobal(
    "IntersectionObserver",
    vi.fn().mockImplementation((callback: IntersectionObserverCallback) => {
      capturedCallback = callback;
      return { observe: mockObserve, disconnect: mockDisconnect };
    })
  );
});

describe("useInfiniteScroll", () => {
  it("does not create observer when ref is not attached to a DOM element", () => {
    renderHook(() =>
      useInfiniteScroll({
        onLoadMore: vi.fn(),
        hasMore: true,
        isLoading: false,
      })
    );

    expect(IntersectionObserver).not.toHaveBeenCalled();
  });

  it("creates observer with default rootMargin", () => {
    render(
      <Sentinel onLoadMore={vi.fn()} hasMore={true} isLoading={false} />
    );

    expect(IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      { rootMargin: "0px 0px 100px 0px" }
    );
  });

  it("creates observer with custom rootMargin", () => {
    render(
      <Sentinel
        onLoadMore={vi.fn()}
        hasMore={true}
        isLoading={false}
        rootMargin="200px"
      />
    );

    expect(IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      { rootMargin: "200px" }
    );
  });

  it("observes the sentinel element", () => {
    const { getByTestId } = render(
      <Sentinel onLoadMore={vi.fn()} hasMore={true} isLoading={false} />
    );

    expect(mockObserve).toHaveBeenCalledWith(getByTestId("sentinel"));
  });

  it("calls onLoadMore when sentinel intersects", () => {
    const mockOnLoadMore = vi.fn();

    render(
      <Sentinel onLoadMore={mockOnLoadMore} hasMore={true} isLoading={false} />
    );

    act(() => {
      capturedCallback(
        [{ isIntersecting: true }] as unknown as IntersectionObserverEntry[],
        {} as IntersectionObserver
      );
    });

    expect(mockOnLoadMore).toHaveBeenCalled();
  });

  it("does not call onLoadMore when hasMore is false", () => {
    const mockOnLoadMore = vi.fn();

    render(
      <Sentinel onLoadMore={mockOnLoadMore} hasMore={false} isLoading={false} />
    );

    act(() => {
      capturedCallback(
        [{ isIntersecting: true }] as unknown as IntersectionObserverEntry[],
        {} as IntersectionObserver
      );
    });

    expect(mockOnLoadMore).not.toHaveBeenCalled();
  });

  it("does not call onLoadMore when isLoading is true", () => {
    const mockOnLoadMore = vi.fn();

    render(
      <Sentinel onLoadMore={mockOnLoadMore} hasMore={true} isLoading={true} />
    );

    act(() => {
      capturedCallback(
        [{ isIntersecting: true }] as unknown as IntersectionObserverEntry[],
        {} as IntersectionObserver
      );
    });

    expect(mockOnLoadMore).not.toHaveBeenCalled();
  });

  it("disconnects observer on unmount", () => {
    const { unmount } = render(
      <Sentinel onLoadMore={vi.fn()} hasMore={true} isLoading={false} />
    );

    unmount();
    expect(mockDisconnect).toHaveBeenCalled();
  });
});
