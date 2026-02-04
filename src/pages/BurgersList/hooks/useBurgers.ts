import { useState, useCallback, useEffect } from "react";
import { Burger } from "@/types";
import { burgersService } from "@/services/burgersService";
import { useFetch } from "@/hooks/useFetch";

interface UseBurgersReturn {
  burgers: Burger[];
  hasMore: boolean;
  isLoading: boolean;
  loadMore: () => Promise<void>;
}

export const useBurgers = (): UseBurgersReturn => {
  const [burgers, setBurgers] = useState<Burger[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const { execute, isLoading } = useFetch<Burger[]>(
    burgersService.fetchBurgers,
    { manual: true }
  );

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    const newBurgers = await execute(page);
    if (newBurgers.length === 0) {
      setHasMore(false);
    } else {
      setBurgers((prev) => [...prev, ...newBurgers]);
      setPage((p) => p + 1);
    }
  }, [page, isLoading, hasMore, execute]);

  useEffect(() => {
    void loadMore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { burgers, hasMore, isLoading, loadMore };
};
