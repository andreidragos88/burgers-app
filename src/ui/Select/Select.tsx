import { ChangeEvent, ReactNode, useMemo } from "react";
import { generateId } from "@/utils/generateId";
import { classNames } from "@/utils/classNames";
import styles from "./Select.module.css";

interface SelectProps {
  id?: string;
  label?: string;
  required?: boolean;
  value?: string | number;
  onChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
  error?: string;
  children: ReactNode;
}

export const Select = ({
  id,
  label,
  required = false,
  value,
  onChange,
  className,
  error,
  children,
}: SelectProps) => {
  const selectId = useMemo(() => id || generateId("select"), [id]);
  const errorId = error ? `${selectId}-error` : undefined;

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <select
        id={selectId}
        className={classNames(styles.select, error && styles.error, className)}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={!!error}
        aria-describedby={errorId}
      >
        {children}
      </select>
      {error && (
        <span id={errorId} className={styles.errorText} role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
