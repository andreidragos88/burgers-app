import { MOCK_BURGERS } from "@/data/burgers";
import { Burger } from "@/types";

const ITEMS_PER_PAGE = 12;

export const burgersService = {
  fetchBurgers: (page: number): Promise<Burger[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = page * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;
        resolve(MOCK_BURGERS.slice(start, end));
      }, 500);
    });
  },

  getBurgerById: (id: string): Burger | undefined => {
    return MOCK_BURGERS.find((b) => b.id === id);
  },
};
