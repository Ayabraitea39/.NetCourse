import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "./AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import { useAuth } from "../../context/AuthContext";

function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
const { login } = useAuth();

 async function handleSubmit(e) {
  e.preventDefault();
  if (password.length < 8) {
    setError("Password must be at least 8 characters.");
    return;
  }
  setError("");

  try {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, password }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text.replace(/^"|"$/g, "") || "Could not create account.");
    }
    login(await res.json());
    navigate("/");
  } catch (err) {
    setError(err.message);
  }
}

  return (
    <AuthLayout first="Create an" second="account." variant="auth-compact">
      <form onSubmit={handleSubmit}>
        <label className="auth-label">Full name</label>
        <input
          className="auth-input"
          type="text"
          placeholder="Alex Smith"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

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
        <p className={error ? "auth-hint auth-error" : "auth-hint"}>
          {error || "Use at least 8 characters."}
        </p>

        <button type="submit" className="auth-btn">
          Create account
        </button>
      </form>

      <div className="auth-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </div>
    </AuthLayout>
  );
}

export default Signup;