import { useParams, useNavigate } from "react-router-dom";
import { Burger, Review, ReviewFormData } from "@/types";
import { burgersService } from "@/services/burgersService";
import { useBurgerReviews } from "./useBurgerReviews";
import { useReviewForm } from "./useReviewForm";
import { ROUTES } from "@/constants/routes";
import { FormEvent } from "react";

interface FormErrors {
  taste?: string;
  texture?: string;
  visualPresentation?: string;
  photo?: string;
}

interface UseBurgerDetailReturn {
  burger: Burger | undefined;
  reviews: Review[];
  isLoadingReviews: boolean;
  reviewsError: Error | null;
  formData: ReviewFormData;
  formErrors: FormErrors;
  isSubmitting: boolean;
  updateField: (field: keyof ReviewFormData, value: number | string | undefined) => void;
  handlePhotoUpload: (file?: File) => void;
  handleSubmit: (e: FormEvent) => Promise<void>;
  handleBack: () => void;
}

export const useBurgerDetail = (): UseBurgerDetailReturn => {
  const { burgerId } = useParams<{ burgerId: string }>();
  const navigate = useNavigate();

  const handleBack = () => navigate(ROUTES.HOME);

  const burger = burgersService.getBurgerById(burgerId || "");

  const { reviews, isLoading: isLoadingReviews, error: reviewsError } = useBurgerReviews(burgerId || "");

  const {
    formData,
    errors: formErrors,
    isSubmitting,
    updateField,
    handlePhotoUpload,
    handleSubmit,
  } = useReviewForm({
    burgerId: burgerId || "",
    onSuccess: handleBack,
  });

  return {
    burger,
    reviews,
    isLoadingReviews,
    reviewsError,
    formData,
    formErrors,
    isSubmitting,
    updateField,
    handlePhotoUpload,
    handleSubmit,
    handleBack,
  };
};
