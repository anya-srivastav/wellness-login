import React from "react";
import "./Dashboard.css";
import {
  FaFireAlt,
  FaLeaf,
  FaSmile,
  FaMedal,
  FaChartPie,
  FaUsers,
  FaRobot,
  FaUserAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      {/* 🌿 Sticky Header */}
      <header className="dashboard-header">
        <div className="logo-area">
          <img src="/logo512.png" alt="VerdeVita Logo" className="logo" />
          <div className="brand-info">
            <h2>VerdeVita</h2>
            <p>Global Wellness Community</p>
          </div>
        </div>
        <button className="logout-btn" onClick={() => navigate("/")}>
          Logout
        </button>
      </header>

      {/* 🌞 Greeting */}
      <section className="greeting">
        <h1>Good Evening, Demo! ✨</h1>
        <p>Ready to nurture your wellness journey today?</p>
      </section>

      <main className="dashboard-content">
        {/* 🔥 Fire Streak */}
        <div className="card red">
          <div className="left">
            <FaFireAlt className="icon" />
            <div>
              <h3>5 days</h3>
              <p>Fire Streak! 🔥</p>
              <small>2 days to treasure chest</small>
            </div>
          </div>
          <button>View Rewards 🏆</button>
        </div>

        {/* 💙 Daily Wellness Quiz */}
        <div className="card blue">
          <div className="left">
            <FaChartPie className="icon" />
            <div>
              <h3>Daily Wellness Quiz</h3>
              <p>Test your knowledge & maintain your streak</p>
              <small>Earn Eco-Coins • Keep Streak Alive</small>
            </div>
          </div>
          <button>Start Quiz 🌿</button>
        </div>

        {/* 🌍 Global Wellness Impact */}
        <div className="card green">
          <div className="left">
            <FaLeaf className="icon" />
            <div>
              <h3>Global Wellness Impact</h3>
              <p>
                You're part of a worldwide movement for health and sustainability
              </p>
            </div>
          </div>
          <div className="stats">
            <h4>2.4M+</h4>
            <p>Active Users</p>
            <h4>127</h4>
            <p>Countries</p>
          </div>
        </div>

        {/* 🥇 Halfway Hero + Mood Cards Side-by-Side */}
        <div className="hero-row">
          <div className="card hero">
            <div className="left">
              <FaMedal className="icon" />
              <div>
                <h3>Halfway Hero!</h3>
                <p>Strong momentum 💪</p>
                <small>120 points earned • 4 tasks left</small>
              </div>
            </div>
            <div className="progress-bar">
              <div className="progress" style={{ width: "67%" }}></div>
            </div>
            <div className="hero-stats">
              <p>67% Complete</p>
              <p>8/12 missions</p>
            </div>
            <div className="action-buttons">
              <button>View Tasks</button>
              <button>Track Mood</button>
              <button>Learn Wisdom</button>
            </div>
          </div>

          <div className="side-cards">
            <div className="card orange">
              <FaSmile className="icon" />
              <div>
                <h3>Mood Check ✨</h3>
                <p>Radiating positive vibes 🌈</p>
                <button>Update</button>
              </div>
            </div>

            <div className="card yellow">
              <FaUserAlt className="icon" />
              <div>
                <h3>Mighty Oak</h3>
                <p>Healthy & Strong 🌿</p>
                <small>Lv.3 • 245</small>
                <button>85% Health</button>
              </div>
            </div>
          </div>
        </div>

        {/* 💡 Tools Section */}
        <div className="tools">
          <div className="tool-card ai">
            <FaRobot className="icon" />
            <h3>AI Health Coach</h3>
            <p>Get personalized guidance</p>
          </div>

          <div className="tool-card community">
            <FaUsers className="icon" />
            <h3>Community</h3>
            <p>Join global challenges</p>
          </div>

          <div className="tool-card analytics">
            <FaChartPie className="icon" />
            <h3>Analytics</h3>
            <p>Track your progress</p>
          </div>

          <div className="tool-card avatar">
            <FaUserAlt className="icon" />
            <h3>My Avatar</h3>
            <p>Nurture & customize</p>
          </div>
        </div>

        {/* 🌱 Environmental Impact */}
        <div className="card dark-green">
          <h3>Your Environmental Impact 🌍</h3>
          <p>Every healthy choice you make helps heal our planet</p>
          <div className="impact">
            <div>
              <h4>3.2 kg</h4>
              <p>CO₂ saved this month</p>
            </div>
            <div>
              <h4>7</h4>
              <p>Trees supported</p>
            </div>
            <button>View Details 🌏</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;