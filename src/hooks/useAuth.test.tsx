import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/store/authSlice";

vi.mock("@/services/authService", () => ({
  authService: {
    login: vi.fn(),
  },
}));

import { useAuth } from "./useAuth";
import { authService } from "@/services/authService";

const mockLogin = vi.mocked(authService.login);

const createStore = () =>
  configureStore({
    reducer: { auth: authReducer },
  });

function wrapper({ children }: { children: React.ReactNode }) {
  return <Provider store={createStore()}>{children}</Provider>;
}

describe("useAuth", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns initial authentication state", () => {
    const { result } = renderHook(() => useAuth(), { wrapper });

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.user).toBe(null);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it("logs in successfully and returns user", async () => {
    const mockUser = { email: "test@example.com", name: "Test User" };
    mockLogin.mockResolvedValueOnce({ user: mockUser });

    const { result } = renderHook(() => useAuth(), { wrapper });

    await act(async () => {
      await result.current.login("test@example.com", "password");
    });

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user).toEqual(mockUser);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBe(null);
    });
  });

  it("sets error on login failure", async () => {
    const errorObj = {
      error: {
        code: "INVALID_CREDENTIALS",
        message: "Invalid email or password",
      },
    };
    mockLogin.mockRejectedValueOnce(errorObj);

    const { result } = renderHook(() => useAuth(), { wrapper });

    await act(async () => {
      try {
        await result.current.login("wrong@example.com", "wrongpass");
        // eslint-disable-next-line no-empty
      } catch (err) {}
    });

    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
      expect(result.current.isLoading).toBe(false);
      expect(result.current.isAuthenticated).toBe(false);
    });
  });

  it("handles generic error", async () => {
    mockLogin.mockRejectedValueOnce(new Error("Network error"));

    const { result } = renderHook(() => useAuth(), { wrapper });

    await act(async () => {
      try {
        await result.current.login("test@example.com", "password");
        // eslint-disable-next-line no-empty
      } catch (err) {}
    });

    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
      expect(result.current.isLoading).toBe(false);
    });
  });

  it("logs out and clears state", () => {
    const { result } = renderHook(() => useAuth(), { wrapper });

    act(() => {
      result.current.logout();
    });

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.user).toBe(null);
  });
});
