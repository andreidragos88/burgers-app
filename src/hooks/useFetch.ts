import { useState, useEffect, useCallback } from "react";

interface UseFetchOptions {
  manual?: boolean;
}

interface UseFetchReturn<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  execute: (...args: any[]) => Promise<T>;
  reset: () => void;
}

export function useFetch<T>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fetchFn: (...args: any[]) => Promise<T>,
  options: UseFetchOptions = {}
): UseFetchReturn<T> {
  const { manual = false } = options;

  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(!manual);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async (...args: any[]) => {
      setIsLoading(true);
      setError(null);

      try {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        const result = await fetchFn(...args);
        setData(result);
        return result;
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [fetchFn]
  );

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!manual) {
      void execute();
    }
  }, [manual, execute]);

  return { data, isLoading, error, execute, reset };
}
