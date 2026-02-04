import { Burger } from "@/types";
import { Card, Button } from "@/ui";
import styles from "./BurgerCard.module.css";

interface BurgerCardProps {
  burger: Burger;
  onReviewClick: (burgerId: string) => void;
  isFirst?: boolean;
}

export const BurgerCard = ({ burger, onReviewClick, isFirst = false }: BurgerCardProps) => {
  const handleReviewClick = () => onReviewClick(burger.id);

  return (
    <Card as="article" className={styles.wrapper}>
      <div className={styles.imageWrapper}>
        <img
          src={burger.image}
          alt={`${burger.name} burger`}
          className={styles.image}
          loading={isFirst ? "eager" : "lazy"}
          fetchPriority={isFirst ? "high" : "auto"}
        />
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>{burger.name}</h2>
        <Button
          variant="primary"
          fullWidth
          onClick={handleReviewClick}
          aria-label={`Write a review for ${burger.name}`}
        >
          Write Review
        </Button>
      </div>
    </Card>
  );
};
