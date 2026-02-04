import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@/test/utils";
import { BurgerDetail } from "@/pages/BurgerDetail";
import * as useBurgerDetailModule from "@/pages/BurgerDetail/hooks/useBurgerDetail";
import { MOCK_BURGERS } from "@/data/burgers";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => ({ burgerId: "burger-1" }),
  };
});

const defaultBurgerDetailHook = {
  burger: MOCK_BURGERS[0],
  reviews: [],
  isLoadingReviews: false,
  reviewsError: null,
  formData: { taste: undefined, texture: undefined, visualPresentation: undefined },
  formErrors: {},
  isSubmitting: false,
  updateField: vi.fn(),
  handlePhotoUpload: vi.fn(),
  handleSubmit: vi.fn(async () => {}),
  handleBack: vi.fn(),
};

describe("BurgerDetail", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(useBurgerDetailModule, "useBurgerDetail").mockReturnValue(defaultBurgerDetailHook);
  });

  it("renders the review form for a valid burger", () => {
    render(<BurgerDetail />);

    expect(screen.getByText("Review: Classic Cheeseburger")).toBeInTheDocument();
    expect(screen.getByLabelText(/taste rating/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/texture rating/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/visual presentation rating/i)).toBeInTheDocument();
  });

  it("displays error message for invalid burger ID", () => {
    vi.spyOn(useBurgerDetailModule, "useBurgerDetail").mockReturnValue({
      ...defaultBurgerDetailHook,
      burger: undefined,
    });

    render(<BurgerDetail />);

    expect(screen.getByText("Burger not found")).toBeInTheDocument();
  });

  it("navigates back to home when back button is clicked", async () => {
    const user = userEvent.setup();
    const mockHandleBack = vi.fn();

    vi.spyOn(useBurgerDetailModule, "useBurgerDetail").mockReturnValue({
      ...defaultBurgerDetailHook,
      handleBack: mockHandleBack,
    });

    render(<BurgerDetail />);

    const backButton = screen.getByRole("button", { name: /go back to burgers list/i });
    await user.click(backButton);

    expect(mockHandleBack).toHaveBeenCalled();
  });

  it("navigates back from error page when back button is clicked", async () => {
    const user = userEvent.setup();
    const mockHandleBack = vi.fn();

    vi.spyOn(useBurgerDetailModule, "useBurgerDetail").mockReturnValue({
      ...defaultBurgerDetailHook,
      burger: undefined,
      handleBack: mockHandleBack,
    });

    render(<BurgerDetail />);

    const backButton = screen.getByRole("button", { name: /back to burgers/i });
    await user.click(backButton);

    expect(mockHandleBack).toHaveBeenCalled();
  });

  it("displays burger image", () => {
    render(<BurgerDetail />);

    const burgerImage = screen.getByAltText("Classic Cheeseburger");
    expect(burgerImage).toBeInTheDocument();
  });

  it("calls updateField when rating is changed", async () => {
    const user = userEvent.setup();
    const mockUpdateField = vi.fn();

    vi.spyOn(useBurgerDetailModule, "useBurgerDetail").mockReturnValue({
      ...defaultBurgerDetailHook,
      updateField: mockUpdateField,
    });

    render(<BurgerDetail />);

    const tasteSelect = screen.getByLabelText(/taste rating/i);
    await user.selectOptions(tasteSelect, "5");

    expect(mockUpdateField).toHaveBeenCalledWith("taste", 5);
  });

  it("opens file picker when upload button is clicked", () => {
    render(<BurgerDetail />);

    const uploadButton = screen.getByRole("button", { name: /upload burger photo/i });
    const fileInput = uploadButton.previousElementSibling as HTMLInputElement;

    expect(fileInput).toBeTruthy();
    expect(fileInput.type).toBe("file");
    expect(fileInput.accept).toBe("image/jpeg,image/jpg");
  });

  it("calls handleSubmit when form is submitted", async () => {
    const user = userEvent.setup();
    const mockHandleSubmit = vi.fn(async () => {});

    vi.spyOn(useBurgerDetailModule, "useBurgerDetail").mockReturnValue({
      ...defaultBurgerDetailHook,
      handleSubmit: mockHandleSubmit,
    });

    render(<BurgerDetail />);

    const submitButton = screen.getByRole("button", { name: /submit review/i });
    await user.click(submitButton);

    expect(mockHandleSubmit).toHaveBeenCalled();
  });

  it("disables submit button when submitting", () => {
    vi.spyOn(useBurgerDetailModule, "useBurgerDetail").mockReturnValue({
      ...defaultBurgerDetailHook,
      isSubmitting: true,
    });

    render(<BurgerDetail />);

    const submitButton = screen.getByRole("button", { name: /submitting/i });
    expect(submitButton).toBeDisabled();
  });

  it("displays photo preview when photo is uploaded", () => {
    const mockPhotoUrl = "https://example.com/burger-photo.jpg";

    vi.spyOn(useBurgerDetailModule, "useBurgerDetail").mockReturnValue({
      ...defaultBurgerDetailHook,
      formData: { ...defaultBurgerDetailHook.formData, photo: mockPhotoUrl },
    });

    render(<BurgerDetail />);

    const photoPreview = screen.getByAltText("Uploaded burger");
    expect(photoPreview).toBeInTheDocument();
    expect(photoPreview).toHaveAttribute("src", mockPhotoUrl);
  });

  it("changes upload button text when photo is added", () => {
    vi.spyOn(useBurgerDetailModule, "useBurgerDetail").mockReturnValue({
      ...defaultBurgerDetailHook,
      formData: { ...defaultBurgerDetailHook.formData, photo: "https://example.com/photo.jpg" },
    });

    render(<BurgerDetail />);

    expect(screen.getByText("Photo Added")).toBeInTheDocument();
  });

});

