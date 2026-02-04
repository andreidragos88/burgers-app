import { BrowserRouter, useRoutes } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import { createRoutes } from "@/routes";

const AppRoutes = () => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const routes = createRoutes(isAuthenticated);
  return useRoutes(routes);
};

export const App = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};
