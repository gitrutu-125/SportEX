import React, { useState } from "react";
import AddGame from "./addGame";
import AddRule from "./addRule";
import ModifyRule from "./modifyRule";
import DeleteRule from "./deleteRule";
import AddVideo from "./addVideo";
import AddPlayers from "./addPlayers";
//import GameInfo from "./GameInfo"; 

export default function AdminDashboard({ sport, onLogout, onBack }) {
  const [showAddGame, setShowAddGame] = useState(false);
  const [showAddRule, setShowAddRule] = useState(false);
  const [showModifyRule, setShowModifyRule] = useState(false);
  const [showDeleteRule, setShowDeleteRule] = useState(false);
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [showAddPlayers, setShowAddPlayers] = useState(false);

  if (showAddGame) {
    return <AddGame sport={sport} onBack={() => setShowAddGame(false)} />;
  }

  if (showAddRule) {
    return <AddRule sport={sport} onBack={() => setShowAddRule(false)} />;
  }

  if (showModifyRule) {
    return <ModifyRule sport={sport} onBack={() => setShowModifyRule(false)} />;
  }

  if (showDeleteRule) {
    return <DeleteRule sport={sport} onBack={() => setShowDeleteRule(false)} />;
  }

  if (showAddVideo) {
    return <AddVideo sport={sport} onBack={() => setShowAddVideo(false)} />;
  }

  if (showAddPlayers) {
    return <AddPlayers sport={sport} onBack={() => setShowAddPlayers(false)} />;
  }

  return (
    <div className="admin-dashboard">
      {/* Header bar */}
      <header className="admin-header">
        <button className="back-arrow" onClick={onBack}>⬅</button>
        <h2>{sport} - Admin Panel</h2>
        <button className="admin-logout-btn" onClick={onLogout}>Logout</button>
      </header>

      <div className="admin-content">
        {/* Left Section */}
        <div className="left-section">
          {/* Game Info */}
          <h3>Game Info</h3>
          <div
            className="operation-card add"
            onClick={() => setShowAddGame(true)}
          >
            <span className="icon">➕</span>
            <p>Add</p>
            <small>(Add / Modify)</small>
          </div>

          {/* Rules */}
          <h3 style={{ marginTop: "20px" }}>Rules</h3>
          <div className="rules-grid">
            <div
              className="operation-card add"
              onClick={() => setShowAddRule(true)}
            >
              <span className="icon">➕</span>
              <p>Add</p>
            </div>

            <div
              className="operation-card modify"
              onClick={() => setShowModifyRule(true)}
            >
              <span className="icon">✏️</span>
              <p>Modify</p>
            </div>

            <div
              className="operation-card delete"
              onClick={() => setShowDeleteRule(true)}
            >
              <span className="icon">🗑️</span>
              <p>Delete</p>
            </div>
          </div>

          {/* Video Links */}
          <h3 style={{ marginTop: "20px" }}>Video Links</h3>
          <div className="rules-grid">
            <div
              className="operation-card add"
              onClick={() => setShowAddVideo(true)}
            >
              <span className="icon">➕</span>
              <p>Add</p>
            </div>
          </div>

          {/* Famous Players */}
          <h3 style={{ marginTop: "20px" }}>Famous Players</h3>
          <div className="rules-grid">
            
              <div
              className="operation-card add"
              onClick={() => setShowAddPlayers(true)}
              >
              <span className="icon">➕</span>
              <p>Add</p>
            </div>
          </div>
          
        </div>

        {/* Right Section (Optional mascot / image) */}
        {/* 
        <div className="right-section">
          <img src="/icons/teddy.png" alt="Mascot" className="teddy" />
        </div> 
        */}
      </div>
    </div>
  );
}
