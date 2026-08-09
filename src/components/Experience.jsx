import { Fade } from "./ui/Fade";
import { Card } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { SectionTitle } from "./ui/SectionTitle";
import { CONFIG } from "../data/config";

export const Experience = () => (
  <section id="experience" style={{ padding: "100px 24px", background: "rgba(255,255,255,.012)" }}>
    <div style={{ maxWidth: 780, margin: "0 auto" }}>
      <SectionTitle label="My Journey" title="Work Experience" />
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", left: 19, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom,#6366f1,transparent)" }} />
        {CONFIG.experience.map((exp, i) => (
          <Fade key={i} delay={i * 0.12} direction="left">
            <div style={{ display: "flex", gap: 30, marginBottom: 36, position: "relative" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, zIndex: 1 }}>
                {exp.emoji}
              </div>
              <Card style={{ padding: "22px 26px", flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 800, color: "#f1f5f9", margin: 0 }}>{exp.role}</h3>
                    <span style={{ color: "#a5b4fc", fontWeight: 600, fontSize: 14 }}>{exp.company}</span>
                  </div>
                  <Badge>{exp.period}</Badge>
                </div>
                <p style={{ color: "#94a3b8", lineHeight: 1.72, fontSize: 14, margin: "8px 0 14px" }}>{exp.desc}</p>
                <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                  {exp.tags.map((t, j) => (
                    <span key={j} style={{ fontSize: 12, color: "#64748b", background: "rgba(255,255,255,.05)", padding: "3px 10px", borderRadius: 6 }}>{t}</span>
                  ))}
                </div>
              </Card>
            </div>
          </Fade>
        ))}
      </div>
    </div>
  </section>
);