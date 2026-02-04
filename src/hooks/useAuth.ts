import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginSuccess, logout } from "@/store/authSlice";
import { authService, LoginResponse } from "@/services/authService";
import { useMutation } from "./useMutation";
import { User } from "@/types";

interface UseAuthReturn {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<LoginResponse>;
  logout: () => void;
  isLoading: boolean;
  error: Error | null;
}

export const useAuth = (): UseAuthReturn => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const { mutate: loginMutate, isLoading, error } = useMutation(
    authService.login
  );

  const login = useCallback(
    async (email: string, password: string) => {
      const response = await loginMutate({ email, password });
      dispatch(loginSuccess(response.user));
      return response;
    },
    [dispatch, loginMutate]
  );

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  return {
    isAuthenticated,
    user,
    login,
    logout: handleLogout,
    isLoading,
    error,
  };
};
