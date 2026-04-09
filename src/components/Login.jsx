import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "../styles/login.css";

const Login = () => {
  const { login } = useContext(AppContext);

  return (
    <div className="login-page">
      <div className="login-card animate-enter">
        <h1 className="app-title">Project Management System</h1>
        <p className="subtitle">Role-based task tracking & management</p>

        <div className="divider" />

        <button className="btn admin" onClick={() => login("Admin")}>
          Login as Admin
        </button>

        <button className="btn member" onClick={() => login("John")}>
          Login as Member – John
        </button>

        <button className="btn member" onClick={() => login("Rakesh")}>
          Login as Member – Rakesh
        </button>

        <p className="footer-text">
          Secure • Role-Based • Real-Time Updates
        </p>
      </div>
    </div>
  );
};

export default Login;