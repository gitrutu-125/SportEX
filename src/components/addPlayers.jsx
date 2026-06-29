import React, { useState } from "react";
import { db } from "../firebaseConfig";
import { addDoc, collection } from "firebase/firestore";

export default function AddPlayers({ sport, onBack }) {
  const [players, setPlayers] = useState("");

  const handleAddPlayers = async () => {
    if (players.trim() === "") {
      alert("Please enter players!");
      return;
    }

    // Split comma-separated names into an array
    const playerList = players.split(",").map((p) => p.trim()).filter((p) => p !== "");

    try {
      await addDoc(collection(db, "players"), {
        sport,
        players: playerList,
        createdAt: new Date(),
      });
      alert(`Players added for ${sport}: ${playerList.join(", ")}`);
      setPlayers(""); // clear input
    } catch (error) {
      console.error("Error adding players: ", error);
      alert("Failed to add players. Please try again.");
    }
  };

  return (
    <div className="add-players-page">
      {/* Header */}
      <header className="admin-header">
        <button className="back-arrow" onClick={onBack}>⬅</button>
        <h2>{sport} - Add Players</h2>
      </header>

      <div className="admin-content">
        {/* Card Container */}
        <div
          className="relative w-[800px] h-[400px] rounded-2xl border-2 border-white/10 bg-white/5 shadow-2xl p-8 overflow-hidden"
          style={{
            margin: "50px auto",
            background: "rgba(255,255,255,0.05)",
            borderRadius: "20px",
            border: "2px solid rgba(255,255,255,0.1)",
            padding: "30px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          }}
        >
          {/* Input */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <textarea
              placeholder="Add Famous Male & Female Players (comma separated)"
              value={players}
              onChange={(e) => setPlayers(e.target.value)}
              className="w-3/4 px-4 py-3 rounded-lg text-black"
              style={{
                background: "#e6eef8",
                borderRadius: "8px",
                border: "none",
                fontSize: "16px",
                padding: "12px",
                width: "100%",
                height: "100px",
                resize: "none",
                marginBottom: "30px",
              }}
            />
          </div>

          {/* Submit Button */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={handleAddPlayers}
              className="admin-login-btn"
              style={{ width: "60%", justifyContent: "center" }}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
