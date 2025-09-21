"use client";

import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");

  return (
    <section>
      <h2 style={{ fontSize: "20px", fontWeight: "bold" }}>★ Contact Us</h2>
      <p style={{ marginTop: "1rem" }}>
        → Email: <strong>abbasnafees682@gmail.com</strong>
      </p>
      <p>→ Phone: <strong>+92 345 5620621</strong></p>

      <div style={{ marginTop: "2rem" }}>
        <label style={{ display: "block", fontSize: "14px", marginBottom: "0.5rem" }}>
          Drop your Email to connect:
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email..."
          style={{
            width: "100%",
            padding: "0.6rem",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            marginBottom: "1rem",
          }}
        />
        <button
          style={{
            padding: "0.6rem 1.5rem",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </div>
    </section>
  );
}
