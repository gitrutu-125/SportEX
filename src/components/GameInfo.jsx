import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfig";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export default function GameInfo({ sport, onBack }) {
  const [games, setGames] = useState([]);
  const [rules, setRules] = useState([]);
  const [videos, setVideos] = useState([]);
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    // Games
    const qGames = query(collection(db, "games"), where("sport", "==", sport));
    const unsubscribeGames = onSnapshot(qGames, (snapshot) => {
      setGames(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });

    // Rules
    const qRules = query(collection(db, "rules"), where("sport", "==", sport));
    const unsubscribeRules = onSnapshot(qRules, (snapshot) => {
      const rulesData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      rulesData.sort((a, b) => a.ruleNo - b.ruleNo);
      setRules(rulesData);
    });

    // Videos
    const qVideos = query(collection(db, "videos"), where("sport", "==", sport));
    const unsubscribeVideos = onSnapshot(qVideos, (snapshot) => {
      setVideos(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });

    // Players
    const qPlayers = query(collection(db, "players"), where("sport", "==", sport));
    const unsubscribePlayers = onSnapshot(qPlayers, (snapshot) => {
      // Flatten all players arrays from docs
      const playerList = snapshot.docs.flatMap((doc) => doc.data().players || []);
      setPlayers(playerList);
    });

    return () => {
      unsubscribeGames();
      unsubscribeRules();
      unsubscribeVideos();
      unsubscribePlayers();
    };
  }, [sport]);

  return (
    <div
      className="game-info-container"
      style={{
        padding: "40px",
        backgroundColor: "#e0f0ff",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {onBack && (
        <button
          onClick={onBack}
          style={{
            fontSize: "24px",
            marginBottom: "20px",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          ⬅ Back
        </button>
      )}

      <h2 style={{ textAlign: "center", marginBottom: "40px", color: "#000", fontSize: "36px" }}>
        {sport.charAt(0).toUpperCase() + sport.slice(1)} Games
      </h2>

      {/* Games Section */}
      <div
        className="games-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
          marginBottom: "40px",
        }}
      >
        {games.length === 0 ? (
          <p style={{ textAlign: "center", gridColumn: "1/-1" }}>
            No games available for {sport}.
          </p>
        ) : (
          games.map((game) => (
            <div
              key={game.id}
              className="game-card"
              style={{
                background: "#ffffff",
                borderRadius: "15px",
                padding: "20px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                color: "#000",
                transition: "transform 0.2s, box-shadow 0.2s",
                textAlign: "justify",
              }}
            >
              {game.image && (
                <img
                  src={game.image}
                  alt={game.name}
                  style={{
                    width: "100%",
                    height: "160px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    marginBottom: "15px",
                  }}
                />
              )}
              <h3 style={{ marginBottom: "10px", fontSize: "22px", fontWeight: "bold" }}>
                {game.name}
              </h3>
              <p style={{ marginBottom: "10px", lineHeight: "1.5" }}>
                {game.description || "No description available."}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Rules Section */}
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#000", fontSize: "30px" }}>
        Rules for {sport}
      </h2>
      <div
        className="rules-container"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "800px",
          margin: "0 auto 40px",
        }}
      >
        {rules.length === 0 ? (
          <p style={{ textAlign: "center" }}>No rules added for {sport}.</p>
        ) : (
          rules.map((rule) => (
            <div
              key={rule.id}
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "15px 20px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                fontSize: "16px",
                color: "#333",
              }}
            >
              <strong>Rule {rule.ruleNo}:</strong> {rule.description}
            </div>
          ))
        )}
      </div>

      {/* Players & Videos Section Side by Side */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {/* Players Section (Left) */}
        <div>
          <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#000", fontSize: "30px" }}>
            Famous Players
          </h2>
          {players.length === 0 ? (
            <p style={{ textAlign: "center" }}>No players added for {sport}.</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
              {players.map((player, index) => (
                <li key={index}>
                  <a
                    href={`https://www.google.com/search?q=${encodeURIComponent(player)} ${sport}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#0073e6", textDecoration: "underline" }}
                  >
                    {player}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Videos Section (Right) */}
        <div>
          <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#000", fontSize: "30px" }}>
            Videos
          </h2>
          {videos.length === 0 ? (
            <p style={{ textAlign: "center" }}>No videos added for {sport}.</p>
          ) : (
            videos.map((video) => (
              <div
                key={video.id}
                style={{
                  background: "#fff",
                  borderRadius: "10px",
                  padding: "15px 20px",
                  marginBottom: "15px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  fontSize: "16px",
                  color: "#333",
                }}
              >
                <a
                  href={video.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#0073e6", textDecoration: "underline" }}
                >
                  {video.link}
                </a>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
