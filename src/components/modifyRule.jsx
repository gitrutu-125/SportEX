import React, { useState } from "react";
import { db } from "../firebaseConfig";
import { collection, query, where, getDocs, updateDoc, doc } from "firebase/firestore";

export default function ModifyRule({ sport, onBack }) {
  const [ruleNo, setRuleNo] = useState("");
  const [ruleDesc, setRuleDesc] = useState("");

  const handleSubmit = async () => {
    if (ruleNo.trim() === "" || ruleDesc.trim() === "") {
      alert("Please enter both Rule No. and Description!");
      return;
    }

    const ruleNumber = Number(ruleNo);
    if (isNaN(ruleNumber)) {
      alert("Please enter a valid number!");
      return;
    }

    try {
      // Find the document by sport and ruleNo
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

      // Update all matching docs (usually one)
      snapshot.forEach(async (ruleDoc) => {
        await updateDoc(doc(db, "rules", ruleDoc.id), {
          description: ruleDesc,
        });
      });

      alert(`Rule ${ruleNumber} updated for ${sport}: ${ruleDesc}`);
      setRuleNo("");
      setRuleDesc("");
    } catch (error) {
      console.error("Error updating rule:", error);
      alert("Failed to update rule.");
    }
  };

  return (
    <div className="modify-rule-page">
      {/* Header */}
      <header className="admin-header">
        <button className="back-arrow" onClick={onBack}>⬅</button>
        <h2>{sport} - Modify Rule</h2>
      </header>

      <div className="admin-content">
        {/* Card Container */}
        <div
          className="relative w-[800px] h-[500px] rounded-2xl border-2 border-white/10 bg-white/5 shadow-2xl p-8 overflow-hidden"
          style={{
            margin: "50px auto",
            background: "rgba(255,255,255,0.05)",
            padding: "30px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          }}
        >
          {/* Rule No Input */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <input
              type="number"
              placeholder="Enter Rule No."
              value={ruleNo}
              onChange={(e) => setRuleNo(e.target.value)}
              className="w-3/4 px-4 py-3 rounded-lg text-black"
              style={{
                background: "#e6eef8",
                borderRadius: "8px",
                border: "none",
                fontSize: "16px",
                padding: "12px",
                marginBottom: "20px",
                width: "80%",
              }}
            />
          </div>

          {/* Rule Description Input */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <textarea
              placeholder="Enter New Rule Description"
              value={ruleDesc}
              onChange={(e) => setRuleDesc(e.target.value)}
              className="w-3/4 px-4 py-3 rounded-lg text-black"
              style={{
                background: "#e6eef8",
                borderRadius: "8px",
                border: "none",
                fontSize: "16px",
                padding: "12px",
                width: "80%",
                height: "120px",
                resize: "none",
                marginBottom: "30px",
              }}
            />
          </div>

          {/* Submit Button */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={handleSubmit}
              className="admin-login-btn"
              style={{ width: "60%", justifyContent: "center" }}
            >
              Modify
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
