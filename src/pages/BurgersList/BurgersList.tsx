import { useNavigate } from "react-router-dom";
import { useBurgers } from "./hooks/useBurgers";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { BurgerCard } from "./components/BurgerCard";
import { ROUTES } from "@/constants/routes";
import styles from "./BurgersList.module.css";

export const BurgersList = () => {
  const navigate = useNavigate();
  const { burgers, hasMore, isLoading, loadMore } = useBurgers();

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    isLoading,
  });

  const handleReviewClick = (burgerId: string) => {
    navigate(ROUTES.BURGER(burgerId));
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Burger Reviews</h1>
        <p className={styles.subtitle}>Discover and review the best burgers</p>
      </header>

      <div className={styles.grid}>
        {burgers.map((burger, index) => (
          <BurgerCard
            key={burger.id}
            burger={burger}
            onReviewClick={handleReviewClick}
            isFirst={index === 0}
          />
        ))}
      </div>

      {isLoading && (
        <div className={styles.loading} role="status">
          Loading more burgers...
        </div>
      )}

      {!isLoading && !hasMore && burgers.length > 0 && (
        <div className={styles.end} role="status">
          You&apos;ve seen all burgers!
        </div>
      )}

      <div ref={sentinelRef} className={styles.sentinel} />
    </main>
  );
};
