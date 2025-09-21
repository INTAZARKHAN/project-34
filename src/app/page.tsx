export default function Home() {
  return (
    <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "center" }}>
      <div>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#1f2937" }}>
          Welcome to <span style={{ color: "#2563eb" }}>VisionCraft</span>
        </h2>
        <p style={{ marginTop: "1rem", lineHeight: "1.6" }}>
          We conjure transformative solutions where innovation fuses with
          precision, forging digital ecosystems that transcend conventions.
        </p>
      </div>
      <div>
        <img
          src="https://via.placeholder.com/400x300"
          alt="VisionCraft showcase"
          style={{ borderRadius: "8px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}
        />
      </div>
    </section>
  );
}
