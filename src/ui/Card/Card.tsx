import { ReactNode } from "react";
import styles from "./Card.module.css";

type CardElement = "div" | "article";

interface CardProps {
  as?: CardElement;
  className?: string;
  children: ReactNode;
}

export const Card = ({
  as: Element = "div",
  className = "",
  children,
}: CardProps) => {
  return (
    <Element className={`${styles.card} ${className}`}>{children}</Element>
  );
};
