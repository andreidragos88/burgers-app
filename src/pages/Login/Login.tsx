import { Button, Input } from "@/ui";
import { Error } from "@/components/Error/Error";
import { useLogin } from "./hooks/useLogin";
import styles from "./Login.module.css";

export const Login = () => {
  const {
    email,
    password,
    isLoading,
    errorMessage,
    handleEmailChange,
    handlePasswordChange,
    handleSubmit,
  } = useLogin();

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <div className={styles.header}>
          <h1 className={styles.title}>Login</h1>
        </div>

        {errorMessage && <Error message={errorMessage} />}

        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={handleEmailChange}
            required
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={handlePasswordChange}
            required
            autoComplete="current-password"
          />
          <Button type="submit" fullWidth disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </Button>
        </form>

        <div className={styles.demoInfo}>
          <p className={styles.demoTitle}>Demo Credentials</p>
          <div className={styles.demoCredentials}>
            <span>
              Email: <strong>test@test.com</strong>
            </span>
            <span>
              Password: <strong>1234</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
