import React, { useState } from "react";
import { db } from "../firebaseConfig";
import { addDoc, collection } from "firebase/firestore";

export default function AddVideo({ sport, onBack }) {
  const [link, setLink] = useState("");

  const handleAddVideo = async () => {
    if (link.trim() === "") {
      alert("Please enter a video link!");
    } else if (!/^https?:\/\//.test(link)) {
      alert("Please enter a valid link (must start with http:// or https://)");
    } else {
      try {
        await addDoc(collection(db, "videos"), {
          sport,
          link,
          createdAt: new Date(),
        });
        alert(`Video link added for ${sport}`);
        setLink(""); // clear input after add
      } catch (error) {
        console.error("Error adding video: ", error);
        alert("Failed to add video. Please try again.");
      }
    }
  };

  return (
    <div className="add-video-page">
      {/* Header */}
      <header className="admin-header">
        <button className="back-arrow" onClick={onBack}>⬅</button>
        <h2>{sport} - Add Video</h2>
      </header>

      <div className="admin-content">
        {/* Card Container */}
        <div
          className="relative w-[800px] h-[350px] rounded-2xl border-2 border-white/10 shadow-2xl p-8 overflow-hidden"
          style={{
            margin: "50px auto",
            background: "rgba(0, 128, 0, 0.1)", // green transparent background
            borderRadius: "20px",
            border: "2px solid rgba(0, 128, 0, 0.3)", // greenish border
            padding: "30px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          }}
        >
          {/* Input */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <textarea
              placeholder="Enter Video Link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="w-3/4 px-4 py-3 rounded-lg text-black"
              style={{
                background: "#e6eef8",
                borderRadius: "8px",
                border: "none",
                fontSize: "16px",
                padding: "12px",
                height: "100px",
                resize: "none",
                marginBottom: "30px",
              }}
            />
          </div>

          {/* Submit Button */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={handleAddVideo}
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
