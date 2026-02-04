import { useEffect } from "react";
import { Review } from "@/types";
import { reviewsService } from "@/services/reviewsService";
import { useFetch } from "@/hooks/useFetch";

interface UseBurgerReviewsReturn {
  reviews: Review[];
  isLoading: boolean;
  error: Error | null;
}

export const useBurgerReviews = (burgerId: string): UseBurgerReviewsReturn => {
  const { data, isLoading, error, execute } = useFetch(
    reviewsService.getReviewsByBurgerId,
    { manual: true }
  );

  useEffect(() => {
    void execute(burgerId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [burgerId]);

  return {
    reviews: data || [],
    isLoading,
    error,
  };
};
