"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ background: "#111827", color: "black", padding: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "900px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "18px", fontWeight: "bold" }}>VisionCraft</h1>
        <ul style={{ display: "flex", listStyle: "none", gap: "1.5rem", margin: 0 }}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/portfolio">Portfolio</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
