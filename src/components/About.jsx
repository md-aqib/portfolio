import { Fade } from "./ui/Fade";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";
import { SectionTitle } from "./ui/SectionTitle";
import { CONFIG } from "../data/config";

export const About = () => (
  <section id="about" style={{ padding: "100px 24px" }}>
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <SectionTitle label="Who I Am" title="About Me" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 48, alignItems: "center" }}>
        <Fade direction="left">
          <div style={{ aspectRatio: "1", borderRadius: 24, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90 }}>
            👨‍💻
          </div>
        </Fade>
        <Fade direction="right" delay={0.15}>
          <div>
            <p style={{ fontSize: 17, color: "#94a3b8", lineHeight: 1.85, marginBottom: 32 }}>
              {CONFIG.about.bio}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 32 }}>
              {CONFIG.about.highlights.map((h, i) => (
                <Card key={i} style={{ padding: "16px 20px" }}>
                  <div style={{ fontSize: 22, fontWeight: 900, color: "#a5b4fc" }}>{h.split(" ")[0]}</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{h.split(" ").slice(1).join(" ")}</div>
                </Card>
              ))}
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Button href={`mailto:${CONFIG.email}`}>Say Hello 👋</Button>
              <Button href={CONFIG.github} variant="ghost">GitHub ↗</Button>
            </div>
          </div>
        </Fade>
      </div>
    </div>
  </section>
);