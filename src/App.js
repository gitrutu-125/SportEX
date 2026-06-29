import React, { useState } from "react";
import Slider from "./components/Slider";
import AdminDashboard from "./components/AdminDashboard";
import GameInfo from "./components/GameInfo";
import "./App.css";

export default function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedSport, setSelectedSport] = useState(null);
  const [viewMode, setViewMode] = useState("home");

  const slides = [
    { src: "/slides/slide1.jpeg", text: "Jump into the world of sports — learning has never been this fun!" },
    { src: "/slides/slide2.jpeg", text: "" },
    { src: "/slides/ind.jpg", text: "Pride of our country!!!" },
    { src: "/slides/rules.jpg", text: "Explore, Various rules are followed in game!!!" }
  ];

  let sports = [
    { name: "Cricket", img: "/icons/Cricket.jpeg" },
    { name: "Aquatics", img: "/icons/Aquatics.jpeg" },
    { name: "Archery", img: "/icons/Archery.jpeg" },
    { name: "Athletics", img: "/icons/Athletics.jpeg" },
    { name: "Badminton", img: "/icons/badminton.jpeg" },
    { name: "Basketball", img: "/icons/Basketball.jpeg" },
    { name: "Boxing", img: "/icons/Boxing.jpeg" },
    { name: "Break Dance", img: "/icons/Breaking.jpeg" },
    { name: "Canoeing", img: "/icons/Canoeing.jpeg" },
    { name: "Cycling", img: "/icons/Cycling.jpeg" },
    { name: "Equestrian", img: "/icons/Equestrian.jpeg" },
    { name: "Fencing", img: "/icons/Fencing.jpeg" },
    { name: "Football", img: "/icons/football.jpeg" },
    { name: "Golf", img: "/icons/Golf.jpeg" },
    { name: "Gymnastics", img: "/icons/gymnastics.jpeg" },
    { name: "Handball", img: "/icons/Handball.jpeg" },
    { name: "Hockey", img: "/icons/Hockey.jpeg" },
    { name: "Judo", img: "/icons/Judo.jpeg" },
    { name: "Modern Pentathlon", img: "/icons/modernpentathlon.jpeg" },
    { name: "Rowing", img: "/icons/rowing.jpeg" },
    { name: "Rugby Sevens", img: "/icons/rugby.jpeg" },
    { name: "Sailing", img:" /icons/sailing.jpeg" },
    { name: "Shooting", img: "/icons/shooting.jpeg" },
    { name: "Skateboarding", img: "/icons/skateboarding.jpeg" },
    { name: "Sport Climbing", img: "/icons/climbing.jpeg" },
    { name: "Surfing", img: "/icons/surfing.jpeg" },
    { name: "Table Tennis", img: "/icons/tabletennis.jpeg" },
    { name: "Taekwondo", img: "/icons/taekwondo.png" },
    { name: "Tennis", img: "/icons/tennis.png" },
    { name: "Triathlon", img: "/icons/triathlon.png" },
    { name: "Volleyball", img: "/icons/volleyball.jpeg" },
    { name: "Weightlifting", img: "/icons/weightlifting.jpeg" },
    { name: "Wrestling", img: "/icons/wrestling.png" },
    { name: "Alpine Skiing", img: "/icons/Alpine.jpeg" },
    { name: "Biathlon", img: "/icons/Biathlon.jpeg" },
    { name: "Bobsleigh", img: "/icons/Bobsleigh.jpeg" },
    { name: "Cross-Country Skiing", img: "/icons/crosscountry.jpeg" },
    { name: "Curling", img: "/icons/Curling.jpeg" },
    { name: "Figure Skating", img: "/icons/figureskating.jpeg" },
    { name: "Ice Hockey", img: "/icons/icehockey.jpeg" },
    { name: "Luge", img: "/icons/Luge.png" },
    { name: "Nordic Combined", img: "/icons/nordic.jpeg" },
    { name: "Skeleton", img: "/icons/skeleton.jpeg" },
    { name: "Ski Jumping", img: "/icons/skijumping.png" },
    { name: "Snowboarding", img: "/icons/snowboarding.png" },
    { name: "Speed Skating", img: "/icons/speedskating.jpeg" },
    { name: "Short-Track Speed Skating", img: "/icons/shorttrack.jpeg" },
    { name: "Freestyle Skiing", img: "/icons/freestyle.jpeg" }
  ];

  // Sort sports by name ascending
  sports.sort((a, b) => a.name.localeCompare(b.name));

  const handleSportClick = (name) => {
    setSelectedSport(name);
    setViewMode(isLoggedIn ? "admin" : "gameinfo");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;
    if (username === "sportshub" && password === "sportshub123") {
      alert("Login Successful ✅");
      setIsLoggedIn(true);
      setShowLogin(false);
    } else {
      alert("Invalid Username or Password ❌");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setSelectedSport(null);
    setViewMode("home");
    alert("Logged out successfully!");
  };

  if (isLoggedIn && viewMode === "admin" && selectedSport) {
    return (
      <AdminDashboard
        sport={selectedSport}
        onLogout={handleLogout}
        onBack={() => { setSelectedSport(null); setViewMode("home"); }}
      />
    );
  }

  if (viewMode === "gameinfo" && selectedSport) {
    return (
      <GameInfo
        sport={selectedSport}
        onBack={() => { setSelectedSport(null); setViewMode("home"); }}
      />
    );
  }

  return (
    <div className="App">
      <header className="header">
        <div className="brand">
          <img className="logo" src="/logo.png" alt="Logo" onError={(e) => (e.currentTarget.style.display = "none")} />
          <span>SportsHub</span>
        </div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About us</a>
          <a href="https://worldathletics.org/">New updates</a>
          {isLoggedIn ? (
            <button className="admin-login-btn" onClick={handleLogout}>Admin Logout</button>
          ) : (
            <button className="admin-login-btn" onClick={() => setShowLogin(true)}>Admin Login</button>
          )}
        </nav>
      </header>

      <div className="slider" id="home">
        <Slider slides={slides} autoPlay intervalMs={3000} />
      </div>

      <section className="section">
        <h2>Sport Section:</h2>
        <div className="icons" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
          {sports.map((s) => (
            <div key={s.name} className="sport-card" onClick={() => handleSportClick(s.name)} style={{ cursor: 'pointer', textAlign: 'center', margin: '10px' }}>
              <img src={s.img} alt={s.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%' }} />
              <p style={{ fontWeight: 'bold', color: '#fff', textShadow: '2px 2px 4px rgba(0,0,0,0.7)', marginTop: '5px' }}>{s.name}</p>
            </div>
          ))}
        </div>
      </section>

          <footer className="footer" id="about">
        <div className="footer-about">
          <h2>About Us</h2>
          <p>
            Welcome to <b>SportsHub</b> — your ultimate destination for all things <b>Olympics</b>! Explore detailed information about every sport played in the Summer and Winter Games, from Aquatics to Snowboarding.
          </p>
          <p>
            Stay updated on the latest rules, player information, and exciting events in the Olympic world. Whether you’re a sports enthusiast, a student, or simply curious about the Olympics, <b>SportsHub</b> makes learning fun, interactive, and engaging.
          </p>
          <p>
            Discover, explore, and stay inspired by the thrilling world of Olympic sports. Your journey to the Olympics starts here!
          </p>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} SportsHub. All rights reserved.</p>
          <p>Contact us: sportshub@example.com</p>
        </div>
      </footer>


      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Admin Login</h2>
            <form onSubmit={handleLogin}>
              <input type="text" name="username" placeholder="Username" required />
              <input type="password" name="password" placeholder="Password" required />
              <button type="submit">Login</button>
            </form>
            <button className="close-btn" onClick={() => setShowLogin(false)}>X</button>
          </div>
        </div>
      )}
    </div>
  );
}
