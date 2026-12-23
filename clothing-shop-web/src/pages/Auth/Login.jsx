import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "./AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
const navigate = useNavigate();
const { login } = useAuth();
const [error, setError] = useState("");

async function handleSubmit(e) {
  e.preventDefault();
  setError("");

  try {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text.replace(/^"|"$/g, "") || "Could not log in.");
    }
    login(await res.json());
    navigate("/");
  } catch (err) {
    setError(err.message);
  }
}
  return (
    <AuthLayout first="Welcome" second="back.">
      <form onSubmit={handleSubmit}>
        <label className="auth-label">Email address</label>
        <input
          className="auth-input"
          type="email"
          placeholder="alex@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="auth-label">Password</label>
        <div className="auth-input-wrap">
          <input
            className="auth-input"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            className="auth-eye"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {error && <p className="auth-hint auth-error">{error}</p>} 
        <button type="submit" className="auth-btn">
          Log in
        </button>
      </form>

      <div className="auth-switch">
         <Link to="/signup">Create an account</Link>
      </div>
    </AuthLayout>
  );
}

export default Login;