import { useState, useCallback, FormEvent } from "react";
import { ReviewFormData, Review } from "@/types";
import { reviewsService } from "@/services/reviewsService";
import { useMutation } from "@/hooks/useMutation";
import { generateId } from "@/utils/generateId";

interface UseReviewFormOptions {
  burgerId: string;
  onSuccess?: () => void;
}

interface FormErrors {
  taste?: string;
  texture?: string;
  visualPresentation?: string;
  photo?: string;
}

type RequiredRatings = {
  taste: number;
  texture: number;
  visualPresentation: number;
};

interface UseReviewFormReturn {
  formData: ReviewFormData;
  errors: FormErrors;
  isSubmitting: boolean;
  updateField: (field: keyof ReviewFormData, value: number | string | undefined) => void;
  handlePhotoUpload: (file?: File) => void;
  handleSubmit: (e: FormEvent) => Promise<void>;
  resetForm: () => void;
}

const initialFormData: ReviewFormData = {
  taste: undefined,
  texture: undefined,
  visualPresentation: undefined,
  photo: undefined,
};

function hasRequiredRatings(
  data: ReviewFormData
): data is ReviewFormData & RequiredRatings {
  return (
    data.taste !== undefined &&
    data.texture !== undefined &&
    data.visualPresentation !== undefined
  );
}

export const useReviewForm = ({
  burgerId,
  onSuccess,
}: UseReviewFormOptions): UseReviewFormReturn => {
  const [formData, setFormData] = useState<ReviewFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});

  const { mutate: submitReview, isLoading: isSubmitting } = useMutation(
    reviewsService.addReview
  );

  const updateField = useCallback(
    (field: keyof ReviewFormData, value: number | string | undefined) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    },
    []
  );

  const handlePhotoUpload = useCallback((file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/jpeg") && !file.type.startsWith("image/jpg")) {
      setErrors((prev) => ({ ...prev, photo: "Only JPG files are allowed" }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, photo: reader.result as string }));
      setErrors((prev) => ({ ...prev, photo: undefined }));
    };
    reader.readAsDataURL(file);
  }, []);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
  }, []);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();

      if (!hasRequiredRatings(formData)) {
        const newErrors: FormErrors = {};
        if (formData.taste === undefined) {
          newErrors.taste = "Please select a taste rating";
        }
        if (formData.texture === undefined) {
          newErrors.texture = "Please select a texture rating";
        }
        if (formData.visualPresentation === undefined) {
          newErrors.visualPresentation = "Please select a visual rating";
        }
        setErrors(newErrors);
        return;
      }

      const newReview: Review = {
        id: generateId("review"),
        burgerId,
        taste: formData.taste,
        texture: formData.texture,
        visualPresentation: formData.visualPresentation,
        photo: formData.photo,
        createdAt: new Date().toISOString(),
      };

      await submitReview(newReview);

      resetForm();
      onSuccess?.();
    },
    [burgerId, formData, resetForm, onSuccess, submitReview]
  );

  return {
    formData,
    errors,
    isSubmitting,
    updateField,
    handlePhotoUpload,
    handleSubmit,
    resetForm,
  };
};
