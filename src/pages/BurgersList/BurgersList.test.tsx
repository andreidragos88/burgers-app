import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@/test/utils";
import { BurgersList } from "@/pages/BurgersList";
import * as useBurgersModule from "@/pages/BurgersList/hooks/useBurgers";
import * as useInfiniteScrollModule from "@/hooks/useInfiniteScroll";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockBurgers = [
  {
    id: "burger-1",
    restaurantId: "rest-1",
    name: "Test Burger 1",
    image: "https://example.com/burger1.jpg",
  },
  {
    id: "burger-2",
    restaurantId: "rest-2",
    name: "Test Burger 2",
    image: "https://example.com/burger2.jpg",
  },
  {
    id: "burger-3",
    restaurantId: "rest-3",
    name: "Test Burger 3",
    image: "https://example.com/burger3.jpg",
  },
];

describe("BurgersList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the page title and subtitle", () => {
    vi.spyOn(useBurgersModule, "useBurgers").mockReturnValue({
      burgers: [],
      hasMore: false,
      isLoading: false,
      loadMore: vi.fn(),
    });

    vi.spyOn(useInfiniteScrollModule, "useInfiniteScroll").mockReturnValue({
      current: null,
    });

    render(<BurgersList />);

    expect(screen.getByText("Burger Reviews")).toBeInTheDocument();
    expect(
      screen.getByText("Discover and review the best burgers")
    ).toBeInTheDocument();
  });

  it("renders burger cards when burgers are available", () => {
    vi.spyOn(useBurgersModule, "useBurgers").mockReturnValue({
      burgers: mockBurgers,
      hasMore: false,
      isLoading: false,
      loadMore: vi.fn(),
    });

    vi.spyOn(useInfiniteScrollModule, "useInfiniteScroll").mockReturnValue({
      current: null,
    });

    render(<BurgersList />);

    expect(screen.getByText("Test Burger 1")).toBeInTheDocument();
    expect(screen.getByText("Test Burger 2")).toBeInTheDocument();
    expect(screen.getByText("Test Burger 3")).toBeInTheDocument();
  });

  it("navigates to review page when review button is clicked", async () => {
    const user = userEvent.setup();

    vi.spyOn(useBurgersModule, "useBurgers").mockReturnValue({
      burgers: [mockBurgers[0]],
      hasMore: false,
      isLoading: false,
      loadMore: vi.fn(),
    });

    vi.spyOn(useInfiniteScrollModule, "useInfiniteScroll").mockReturnValue({
      current: null,
    });

    render(<BurgersList />);

    const reviewButton = screen.getByRole("button", {
      name: /write a review for test burger 1/i,
    });
    await user.click(reviewButton);

    expect(mockNavigate).toHaveBeenCalledWith("/burger/burger-1");
  });

  it("displays loading indicator when loading more burgers", () => {
    vi.spyOn(useBurgersModule, "useBurgers").mockReturnValue({
      burgers: [],
      hasMore: true,
      isLoading: true,
      loadMore: vi.fn(),
    });

    vi.spyOn(useInfiniteScrollModule, "useInfiniteScroll").mockReturnValue({
      current: null,
    });

    render(<BurgersList />);

    expect(screen.getByText("Loading more burgers...")).toBeInTheDocument();
  });

  it("displays end message when all burgers are loaded", () => {
    vi.spyOn(useBurgersModule, "useBurgers").mockReturnValue({
      burgers: [mockBurgers[0]],
      hasMore: false,
      isLoading: false,
      loadMore: vi.fn(),
    });

    vi.spyOn(useInfiniteScrollModule, "useInfiniteScroll").mockReturnValue({
      current: null,
    });

    render(<BurgersList />);

    expect(screen.getByText("You've seen all burgers!")).toBeInTheDocument();
  });

  it("does not display end message when no burgers are loaded", () => {
    vi.spyOn(useBurgersModule, "useBurgers").mockReturnValue({
      burgers: [],
      hasMore: false,
      isLoading: false,
      loadMore: vi.fn(),
    });

    vi.spyOn(useInfiniteScrollModule, "useInfiniteScroll").mockReturnValue({
      current: null,
    });

    render(<BurgersList />);

    expect(
      screen.queryByText("You've seen all burgers!")
    ).not.toBeInTheDocument();
  });

  it("loading indicator has status role", () => {
    vi.spyOn(useBurgersModule, "useBurgers").mockReturnValue({
      burgers: [],
      hasMore: true,
      isLoading: true,
      loadMore: vi.fn(),
    });

    vi.spyOn(useInfiniteScrollModule, "useInfiniteScroll").mockReturnValue({
      current: null,
    });

    render(<BurgersList />);

    const loadingElement = screen.getByText("Loading more burgers...");
    expect(loadingElement.closest("div")).toHaveAttribute("role", "status");
  });

  it("end message has status role", () => {
    vi.spyOn(useBurgersModule, "useBurgers").mockReturnValue({
      burgers: [mockBurgers[0]],
      hasMore: false,
      isLoading: false,
      loadMore: vi.fn(),
    });

    vi.spyOn(useInfiniteScrollModule, "useInfiniteScroll").mockReturnValue({
      current: null,
    });

    render(<BurgersList />);

    const endElement = screen.getByText("You've seen all burgers!");
    expect(endElement.closest("div")).toHaveAttribute("role", "status");
  });

  it("first card image is eager with high fetch priority, rest are lazy", () => {
    vi.spyOn(useBurgersModule, "useBurgers").mockReturnValue({
      burgers: mockBurgers,
      hasMore: false,
      isLoading: false,
      loadMore: vi.fn(),
    });

    vi.spyOn(useInfiniteScrollModule, "useInfiniteScroll").mockReturnValue({
      current: null,
    });

    render(<BurgersList />);

    const images = screen.getAllByRole("img");

    // first image — LCP candidate
    expect(images[0]).toHaveAttribute("loading", "eager");
    expect(images[0]).toHaveAttribute("fetchpriority", "high");

    // all subsequent images — deferred
    for (const img of images.slice(1)) {
      expect(img).toHaveAttribute("loading", "lazy");
      expect(img).toHaveAttribute("fetchpriority", "auto");
    }
  });
});
