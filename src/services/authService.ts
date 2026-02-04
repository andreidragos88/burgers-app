export interface LoginCredentials {
  email: string;
  password: string;
}

export interface User {
  email: string;
  name: string;
}

export interface LoginResponse {
  user: User;
}

export interface AuthError {
  error: {
    code: string;
    message: string;
  };
}

const DEMO_USER: User = {
  email: "test@test.com",
  name: "Test User",
};

const DEMO_PASSWORD = "1234";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (
          credentials.email === DEMO_USER.email &&
          credentials.password === DEMO_PASSWORD
        ) {
          resolve({ user: DEMO_USER });
        } else {
          reject({
            error: {
              code: "INVALID_CREDENTIALS",
              message: "Invalid email or password",
            },
          } as AuthError);
        }
      }, 800);
    });
  },
};
