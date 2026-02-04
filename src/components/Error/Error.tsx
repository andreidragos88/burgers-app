import styles from "./Error.module.css";

interface ErrorProps {
  message: string;
}

export const Error = ({ message }: ErrorProps) => {
  return (
    <div className={styles.error}>
      <p className={styles.message}>{message}</p>
    </div>
  );
};
