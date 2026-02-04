import { RouteObject, Navigate } from "react-router-dom";
import { Login } from "@/pages/Login";
import { BurgersList } from "@/pages/BurgersList";
import { BurgerDetail } from "@/pages/BurgerDetail";
import { Layout } from "@/components/Layout";
import { ROUTES } from "@/constants/routes";

export const createRoutes = (isAuthenticated: boolean): RouteObject[] => [
  {
    path: ROUTES.LOGIN,
    element: isAuthenticated ? <Navigate to={ROUTES.HOME} /> : <Login />,
  },
  {
    path: ROUTES.HOME,
    element: (
      <Layout>
        <BurgersList />
      </Layout>
    ),
  },
  {
    path: ROUTES.BURGER_PATH,
    element: (
      <Layout>
        <BurgerDetail />
      </Layout>
    ),
  },
  {
    path: "*",
    element: <Navigate to={ROUTES.HOME} />,
  },
];
