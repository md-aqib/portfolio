import { CONFIG } from "../data/config";

export const Footer = () => (
  <footer style={{ borderTop: "1px solid rgba(255,255,255,.06)", padding: "28px 24px", textAlign: "center" }}>
    <p style={{ color: "#475569", fontSize: 14 }}>
      Designed & built by{" "}
      <span style={{ color: "#6366f1", fontWeight: 700 }}>{CONFIG.name}</span>{" "}
      · {new Date().getFullYear()} · Built with React
    </p>
  </footer>
);