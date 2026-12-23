import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./Auth.css";

function AuthLayout({ first, second, children,variant="" }) {
  return (
      <main className={`auth ${variant}`}>
      <div className="auth-inner">
        <Link to="/" className="auth-back">
          <ArrowLeft size={18} /> Back to home
        </Link>

        <div className="auth-line" />

        <div className="auth-grid">
          <h1 className="auth-title">
            {first}
            <br />
            <em>{second}</em>
          </h1>

          <div className="auth-form-wrap">{children}</div>
        </div>
      </div>
    </main>
  );
}

export default AuthLayout;