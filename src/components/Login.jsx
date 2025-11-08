import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../assets/logo.png";

function Login() {
  const [isJoinUs, setIsJoinUs] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      {/* 🌿 Logo Section */}
      <div className="logo-section">
        <img src={logo} alt="Verdevita Logo" className="main-logo" />
        <h2 className="heading">Transform Your Wellness Journey</h2>
        <div className="tags">
          <span>Wellness Tracking</span>
          <span>Eco–Conscious</span>
          <span>AI Powered</span>
        </div>
      </div>

      {/* 🌿 Card Section */}
      <div className="login-card">
        <div className="tab-switch">
          <button
            className={!isJoinUs ? "active" : ""}
            onClick={() => setIsJoinUs(false)}
          >
            Welcome Back
          </button>
          <button
            className={isJoinUs ? "active" : ""}
            onClick={() => setIsJoinUs(true)}
          >
            Join Us
          </button>
        </div>

        {/* Login Form */}
        {!isJoinUs ? (
          <div className="login-form">
            <h3>Welcome Back!</h3>
            <p>Continue your wellness journey</p>
            <input type="text" placeholder="Email or Phone" />
            <input type="password" placeholder="Password" />
            <button className="primary-btn" onClick={handleLogin}>
              Sign In
            </button>
            <p className="or">or continue with</p>
            <button className="google-btn">Continue with Google</button>
          </div>
        ) : (
          /* Join Us Form */
          <div className="join-form">
            <h3>Start Your Journey</h3>
            <p>Begin with your personal wellness seed 🌱</p>
            <input type="text" placeholder="Full Name" />
            <div className="input-row">
              <input type="email" placeholder="Email" />
              <input type="number" placeholder="Age" />
            </div>
            <input type="tel" placeholder="Phone" />
            <div className="input-row">
              <select>
                <option>Gender</option>
                <option>Female</option>
                <option>Male</option>
              </select>
              <input type="number" placeholder="Weight (kg)" />
              <input type="number" placeholder="Height (cm)" />
            </div>
            <input type="password" placeholder="Password" />
            <button className="primary-btn" onClick={handleLogin}>
              Plant Your Seed 🌱
            </button>
            <p className="or">or continue with</p>
            <button className="google-btn">Continue with Google</button>
          </div>
        )}
      </div>

      {/* 🌿 Footer */}
      <footer>
        <p>✅ 2.4M+ Active Users | 🌍 190+ Countries</p>
        <small>
          Transform your wellness journey with AI-powered insights
        </small>
      </footer>
    </div>
  );
}

export default Login;