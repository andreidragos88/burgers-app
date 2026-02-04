import { describe, it, expect } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import authReducer, { loginSuccess, logout } from "./authSlice";

const createStore = () =>
  configureStore({
    reducer: { auth: authReducer },
  });

describe("authSlice", () => {
  describe("initial state", () => {
    it("starts unauthenticated with no user", () => {
      const store = createStore();
      const state = store.getState().auth;

      expect(state.isAuthenticated).toBe(false);
      expect(state.user).toBeNull();
    });
  });

  describe("loginSuccess", () => {
    it("sets user and marks as authenticated", () => {
      const store = createStore();

      store.dispatch(loginSuccess({ email: "demo@test.com", name: "Demo" }));

      const state = store.getState().auth;
      expect(state.isAuthenticated).toBe(true);
      expect(state.user).toEqual({ email: "demo@test.com", name: "Demo" });
    });

    it("overwrites previous user", () => {
      const store = createStore();

      store.dispatch(loginSuccess({ email: "first@test.com", name: "First" }));
      store.dispatch(loginSuccess({ email: "second@test.com", name: "Second" }));

      const state = store.getState().auth;
      expect(state.user).toEqual({ email: "second@test.com", name: "Second" });
    });
  });

  describe("logout", () => {
    it("clears user and marks as unauthenticated", () => {
      const store = createStore();

      store.dispatch(loginSuccess({ email: "demo@test.com", name: "Demo" }));
      store.dispatch(logout());

      const state = store.getState().auth;
      expect(state.isAuthenticated).toBe(false);
      expect(state.user).toBeNull();
    });

    it("maintains logged out state when already logged out", () => {
      const store = createStore();

      store.dispatch(logout());

      const state = store.getState().auth;
      expect(state.isAuthenticated).toBe(false);
      expect(state.user).toBeNull();
    });
  });
});
