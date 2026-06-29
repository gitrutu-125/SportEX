
import React, { useState } from "react";
import { db } from "../firebaseConfig"; 
import { collection, addDoc } from "firebase/firestore";

export default function AddGame({ sport, onBack }) {
  const [desc, setDesc] = useState("");

  const handleModify = async () => {
    if (desc.trim() === "") {
      alert("Please enter a description!");
      return;
    }

    try {
      // Save description to Firestore
      await addDoc(collection(db, "games"), {
        sport: sport,
        description: desc,
        createdAt: new Date(),
      });

      alert(`Description added for ${sport} ✅`);
      setDesc(""); // clear input after adding
    } catch (error) {
      console.error("Error adding description:", error);
      alert("Failed to add description ❌");
    }
  };

  return (
    <div className="add-game-page">
      {/* Header */}
      <header className="admin-header">
        <button className="back-arrow" onClick={onBack}>
          ⬅
        </button>
        <h2>{sport} - Add Game Description</h2>
      </header>

      <div className="admin-content">
        {/* Card Container */}
        <div
          className="relative w-[800px] h-[500px] rounded-2xl border-2 border-white/10 bg-white/5 shadow-2xl p-8 overflow-hidden"
          style={{
            margin: "50px auto",
            position: "relative",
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
              type="text"
              placeholder="Add Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-3/4 px-4 py-3 rounded-lg text-black"
              style={{
                background: "#e6eef8",
                borderRadius: "8px",
                border: "none",
                fontSize: "16px",
                padding: "12px",
                width: "150%",
                height: "100px",
                resize: "none",
                marginBottom: "30px",
              }}
            />
          </div>

          {/* Submit Button */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={handleModify}
              className="admin-login-btn"
              style={{ width: "60%", justifyContent: "center" }}
            >
              Submit
            </button>
          </div>

          {/* Soccer Boy Image */}
          {/* <img
            src="https://i.ibb.co/zSwqXhV/soccer-boy.png"
            alt="Soccer Boy"
            className="absolute bottom-2 right-10 w-40"
          /> */}
        </div>
      </div>
    </div>
  );
}
