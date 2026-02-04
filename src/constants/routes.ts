export const ROUTES = {
  LOGIN: "/login",
  HOME: "/",
  BURGER: (burgerId: string) => `/burger/${burgerId}`,
  BURGER_PATH: "/burger/:burgerId",
} as const;
