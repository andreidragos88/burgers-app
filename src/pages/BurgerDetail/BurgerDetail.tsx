import { FormEvent } from "react";
import { useBurgerDetail } from "./hooks/useBurgerDetail";
import { ReviewForm } from "./components/ReviewForm";
import { ReviewsList } from "./components/ReviewsList";
import { Button } from "@/ui";
import styles from "./BurgerDetail.module.css";

export const BurgerDetail = () => {
  const {
    burger,
    reviews,
    isLoadingReviews,
    formData,
    formErrors,
    isSubmitting,
    updateField,
    handlePhotoUpload,
    handleSubmit: submitForm,
    handleBack,
  } = useBurgerDetail();

  const handleFormSubmit = (e: FormEvent) => {
    void submitForm(e);
  };

  if (!burger) {
    return (
      <main className={styles.page}>
        <div className={styles.error}>
          <h1>Burger not found</h1>
          <Button variant="outline" onClick={handleBack}>
            Back to Burgers
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Button
          variant="outline"
          onClick={handleBack}
          aria-label="Go back to burgers list"
        >
          Back
        </Button>
        <h1 className={styles.title}>Review: {burger.name}</h1>
        <div className={styles.burgerInfo}>
          <img
            src={burger.image}
            alt={burger.name}
            className={styles.burgerImage}
          />
        </div>
      </header>

      <section className={styles.formSection}>
        <ReviewForm
          formData={formData}
          errors={formErrors}
          isSubmitting={isSubmitting}
          onSubmit={handleFormSubmit}
          onFieldChange={updateField}
          onPhotoUpload={handlePhotoUpload}
        />
      </section>

      <section className={styles.reviewsSection}>
        {isLoadingReviews && (
          <div className={styles.loading}>Loading reviews...</div>
        )}

        {!isLoadingReviews && reviews.length > 0 && (
          <ReviewsList reviews={reviews} />
        )}

        {!isLoadingReviews && reviews.length === 0 && (
          <div className={styles.noReviews}>
            No reviews yet. Be the first to review!
          </div>
        )}
      </section>
    </main>
  );
};
