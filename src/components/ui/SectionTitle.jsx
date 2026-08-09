import { Fade } from "./Fade";

export const SectionTitle = ({ label, title, subtitle }) => (
  <Fade>
    <div style={{ textAlign: "center", marginBottom: 56 }}>
      <p style={{ color: "#6366f1", fontWeight: 700, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 12px" }}>
        {label}
      </p>
      <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 900, color: "#f1f5f9", margin: "0 0 16px" }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ color: "#94a3b8", maxWidth: 520, margin: "0 auto", lineHeight: 1.75, fontSize: 15 }}>
          {subtitle}
        </p>
      )}
    </div>
  </Fade>
);