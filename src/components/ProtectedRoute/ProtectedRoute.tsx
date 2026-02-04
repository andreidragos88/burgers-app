import { ReactNode } from "react";
//import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    // commentted to be able to access protected routes during development
    // might be useful also for you to check things
    //return <Navigate to="/login" />;
  }

  return <>{children}</>;
};
