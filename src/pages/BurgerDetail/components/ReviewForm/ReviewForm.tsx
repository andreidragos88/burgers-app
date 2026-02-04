import { FormEvent, ChangeEvent, useRef } from "react";
import { ReviewFormData } from "@/types";
import { Button, Select } from "@/ui";
import { RATING_VALUES } from "@/constants/ratings";
import styles from "./ReviewForm.module.css";

interface ReviewFormProps {
  formData: ReviewFormData;
  errors: {
    taste?: string;
    texture?: string;
    visualPresentation?: string;
    photo?: string;
  };
  isSubmitting: boolean;
  onSubmit: (e: FormEvent) => void;
  onFieldChange: (field: keyof ReviewFormData, value: number | string | undefined) => void;
  onPhotoUpload: (file?: File) => void;
}

export const ReviewForm = ({
  formData,
  errors,
  isSubmitting,
  onSubmit,
  onFieldChange,
  onPhotoUpload,
}: ReviewFormProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTasteChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onFieldChange("taste", e.target.value ? Number(e.target.value) : undefined);
  };

  const handleTextureChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onFieldChange("texture", e.target.value ? Number(e.target.value) : undefined);
  };

  const handleVisualChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onFieldChange("visualPresentation", e.target.value ? Number(e.target.value) : undefined);
  };

  const handlePhotoButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onPhotoUpload(file);
    }
  };

  return (
    <form onSubmit={onSubmit} className={styles.form} noValidate>
      <Select
        id="taste-rating"
        label="Taste Rating"
        value={formData.taste ?? ""}
        onChange={handleTasteChange}
        error={errors.taste}
        required
      >
        <option value="">Select rating</option>
        {RATING_VALUES.map((rating) => (
          <option key={rating} value={rating}>
            {rating}
          </option>
        ))}
      </Select>

      <Select
        id="texture-rating"
        label="Texture Rating"
        value={formData.texture ?? ""}
        onChange={handleTextureChange}
        error={errors.texture}
        required
      >
        <option value="">Select rating</option>
        {RATING_VALUES.map((rating) => (
          <option key={rating} value={rating}>
            {rating}
          </option>
        ))}
      </Select>

      <Select
        id="visual-rating"
        label="Visual Presentation Rating"
        value={formData.visualPresentation ?? ""}
        onChange={handleVisualChange}
        error={errors.visualPresentation}
        required
      >
        <option value="">Select rating</option>
        {RATING_VALUES.map((rating) => (
          <option key={rating} value={rating}>
            {rating}
          </option>
        ))}
      </Select>

      <div className={styles.photoField}>
        <label htmlFor="photo-upload" className={styles.photoLabel}>
          Burger Photo (Optional)
        </label>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg"
          onChange={handleFileChange}
          style={{ display: "none" }}
          aria-label="Upload burger photo"
        />
        <Button
          type="button"
          variant="secondary"
          onClick={handlePhotoButtonClick}
          aria-label="Upload burger photo"
        >
          {formData.photo ? "Photo Added" : "Add Photo"}
        </Button>
        {errors.photo && (
          <span className={styles.errorText} role="alert">
            {errors.photo}
          </span>
        )}
        {formData.photo && (
          <div className={styles.photoPreview}>
            <img
              src={formData.photo}
              alt="Uploaded burger"
              className={styles.photo}
            />
          </div>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        fullWidth
        disabled={isSubmitting}
      >
        {isSubmitting ? "Submitting..." : "Submit Review"}
      </Button>
    </form>
  );
};
