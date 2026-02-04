import { useState, FormEvent, ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { ROUTES } from "@/constants/routes";

interface UseLoginReturn {
  email: string;
  password: string;
  isLoading: boolean;
  errorMessage: string | null;
  handleEmailChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handlePasswordChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormEvent) => void;
}

export const useLogin = (): UseLoginReturn => {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    void (async () => {
      try {
        await login(email, password);
        navigate(ROUTES.HOME);
      } catch (err) {
        console.error("Login failed:", err);
      }
    })();
  };

  return {
    email,
    password,
    isLoading,
    errorMessage: error?.message ?? null,
    handleEmailChange,
    handlePasswordChange,
    handleSubmit,
  };
};
