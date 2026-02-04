import { Review } from "@/types";
import { Card } from "@/ui";
import styles from "./ReviewsList.module.css";

interface ReviewsListProps {
  reviews: Review[];
}

export const ReviewsList = ({ reviews }: ReviewsListProps) => {
  if (reviews.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No reviews yet. Be the first to review this burger!</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      <h2 className={styles.title}>Previous Reviews ({reviews.length})</h2>
      <div className={styles.reviews}>
        {reviews.map((review) => (
          <Card key={review.id} className={styles.reviewCard}>
            <div className={styles.ratings}>
              <div className={styles.rating}>
                <span className={styles.label}>Taste:</span>
                <span className={styles.value}>{review.taste}/5</span>
              </div>
              <div className={styles.rating}>
                <span className={styles.label}>Texture:</span>
                <span className={styles.value}>{review.texture}/5</span>
              </div>
              <div className={styles.rating}>
                <span className={styles.label}>Presentation:</span>
                <span className={styles.value}>{review.visualPresentation}/5</span>
              </div>
            </div>
            {review.photo && (
              <img
                src={review.photo}
                alt="Review photo"
                className={styles.photo}
              />
            )}
            <time className={styles.date}>
              {new Date(review.createdAt).toLocaleDateString()}
            </time>
          </Card>
        ))}
      </div>
    </div>
  );
};
