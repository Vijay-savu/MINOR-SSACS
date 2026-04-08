import { useState } from "react";

export default function LoginForm({ onSubmit, isLoading, errorMessage }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  return (
    <form
      className="login-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(formData);
      }}
    >
      <label>
        <span>Admin Email</span>
        <input
          type="email"
          value={formData.email}
          onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
          placeholder="admin@company.com"
          required
        />
      </label>

      <label>
        <span>Password</span>
        <input
          type="password"
          value={formData.password}
          onChange={(event) =>
            setFormData((current) => ({
              ...current,
              password: event.target.value
            }))
          }
          placeholder="Enter your password"
          required
        />
      </label>

      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}

      <button type="submit" className="primary-button" disabled={isLoading}>
        {isLoading ? "Signing in..." : "Secure Login"}
      </button>
    </form>
  );
}
