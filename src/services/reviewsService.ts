import { Review } from "@/types";

const STORAGE_KEY = "burger-reviews";

const getReviewsFromStorage = (): Review[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Review[]) : [];
  } catch (error) {
    console.error("Failed to load reviews from localStorage:", error);
    return [];
  }
};

export const reviewsService = {
  getReviews: (): Promise<Review[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getReviewsFromStorage());
      }, 300);
    });
  },

  getReviewsByBurgerId: (burgerId: string): Promise<Review[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const reviews = getReviewsFromStorage();
        resolve(reviews.filter((review) => review.burgerId === burgerId));
      }, 300);
    });
  },

  saveReviews: (reviews: Review[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch (error) {
      console.error("Failed to save reviews to localStorage:", error);
    }
  },

  addReview: (review: Review): Promise<Review> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const reviews = getReviewsFromStorage();
        reviews.push(review);
        reviewsService.saveReviews(reviews);
        resolve(review);
      }, 500);
    });
  },
};
