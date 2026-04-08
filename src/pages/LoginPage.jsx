import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import LoginForm from "../components/LoginForm";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { loginAdmin } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async ({ email, password }) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      await loginAdmin(email, password);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setErrorMessage("Login failed. Confirm the admin email and password in Firebase Authentication.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <section className="login-shell">
        <article className="hero-card">
          <p className="eyebrow">Adaptive Multi-Factor Smart Access Control System</p>
          <h1>Real-time oversight for your smart entry points.</h1>
          <p className="hero-copy">
            Monitor door events, flag risky access attempts, and manage trusted identities
            from a single secure admin dashboard.
          </p>
          <div className="feature-grid">
            <div>
              <strong>NFC + BLE aware</strong>
              <p>Designed for IoT access events coming from the ESP32 device layer.</p>
            </div>
            <div>
              <strong>Risk-driven alerts</strong>
              <p>Surface high-risk activity instantly with live Firestore updates.</p>
            </div>
          </div>
        </article>

        <article className="panel login-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Admin Authentication</p>
              <h3>Sign in to continue</h3>
            </div>
          </div>
          <LoginForm onSubmit={handleLogin} isLoading={isLoading} errorMessage={errorMessage} />
        </article>
      </section>
    </Layout>
  );
}
