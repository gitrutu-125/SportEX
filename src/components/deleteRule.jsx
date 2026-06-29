import React, { useState } from "react";
import { db } from "../firebaseConfig";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";

export default function DeleteRule({ sport, onBack }) {
  const [ruleNo, setRuleNo] = useState("");

  const handleDelete = async () => {
    if (ruleNo.trim() === "") {
      alert("Please enter a Rule Number!");
      return;
    }

    const ruleNumber = Number(ruleNo);
    if (isNaN(ruleNumber)) {
      alert("Please enter a valid number!");
      return;
    }

    try {
      // Find rule doc with given sport + ruleNo
      const q = query(
        collection(db, "rules"),
        where("sport", "==", sport),
        where("ruleNo", "==", ruleNumber)
      );

      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        alert(`No rule found with number ${ruleNumber} for ${sport}`);
        return;
      }

      // Delete all matching docs (usually just one)
      snapshot.forEach(async (ruleDoc) => {
        await deleteDoc(doc(db, "rules", ruleDoc.id));
      });

      alert(`Rule ${ruleNumber} deleted for ${sport}`);
      setRuleNo(""); // reset input
    } catch (error) {
      console.error("Error deleting rule:", error);
      alert("Failed to delete rule.");
    }
  };

  return (
    <div className="delete-rule-page">
      {/* Header */}
      <header className="admin-header">
        <button className="back-arrow" onClick={onBack}>⬅</button>
        <h2>{sport} - Delete Rule</h2>
      </header>

      <div className="admin-content">
        {/* Card Container */}
        <div
          className="relative w-[800px] h-[300px] rounded-2xl border-2 border-white/10 bg-white/5 shadow-2xl p-8 overflow-hidden"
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
            <input
              type="number"
              placeholder="Enter Rule Number"
              value={ruleNo}
              onChange={(e) => setRuleNo(e.target.value)}
              className="w-3/4 px-4 py-3 rounded-lg text-black"
              style={{
                background: "#e6eef8",
                borderRadius: "8px",
                border: "none",
                fontSize: "16px",
                padding: "12px",
                width: "150%",
                marginBottom: "30px",
              }}
            />
          </div>

          {/* Submit Button */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={handleDelete}
              className="admin-login-btn"
              style={{ width: "60%", justifyContent: "center" }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
