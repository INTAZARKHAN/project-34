import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "VisionCraft",
  description: "Shaping digital futures with elegance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#f8fafc", color: "#1f2937" }}>
        <Navbar />
        <main style={{ minHeight: "80vh", maxWidth: "900px", margin: "0 auto", padding: "2rem" }}>
          {children}
        </main>
        <footer style={{ background: "#111827", color: "#fff", textAlign: "center", padding: "1rem", fontSize: "14px" }}>
          ★ {new Date().getFullYear()} VisionCraft — Digital Ingenuity Unleashed ★
        </footer>
      </body>
    </html>
  );
}
