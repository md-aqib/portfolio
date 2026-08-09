import { useState, useCallback } from "react";
import { Fade } from "./ui/Fade";
import { Button } from "./ui/Button";
import { CONFIG } from "../data/config";

export const Hero = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const handleMouseMove = useCallback((e) => {
    setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 18,
      y: (e.clientY / window.innerHeight - 0.5) * 18,
    });
  }, []);

  return (
    <section id="hero" onMouseMove={handleMouseMove} style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "80px 24px 40px" }}>
      {/* Animated background orbs */}
      {[["18%","30%","#6366f1"],["76%","58%","#8b5cf6"],["50%","85%","#3b82f6"]].map(([x, y, c], i) => (
        <div key={i} style={{ position: "absolute", left: x, top: y, width: 480, height: 480, borderRadius: "50%", background: `radial-gradient(circle,${c}1e 0%,transparent 68%)`, transform: `translate(-50%,-50%) translate(${mouse.x*(i+1)*.28}px,${mouse.y*(i+1)*.28}px)`, transition: "transform .12s ease", pointerEvents: "none" }} />
      ))}

      <div style={{ maxWidth: 820, textAlign: "center", position: "relative", zIndex: 1 }}>
        <Fade delay={0.1}>
          <span style={{ display: "inline-block", background: "rgba(99,102,241,.1)", border: "1px solid rgba(99,102,241,.3)", color: "#a5b4fc", padding: "6px 20px", borderRadius: 30, fontSize: 13, fontWeight: 700, marginBottom: 24 }}>
            👋  Available for new projects
          </span>
        </Fade>

        <Fade delay={0.2}>
          <h1 style={{ fontSize: "clamp(38px,6.5vw,80px)", fontWeight: 900, lineHeight: 1.07, margin: "0 0 22px", color: "#f1f5f9" }}>
            Hi, I'm <span style={{ background: "linear-gradient(135deg,#6366f1,#a78bfa,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {CONFIG.name.split(" ")[1]}
            </span>
            <br />{CONFIG.role}
          </h1>
        </Fade>

        <Fade delay={0.35}>
          <p style={{ fontSize: "clamp(15px,2vw,19px)", color: "#94a3b8", lineHeight: 1.75, maxWidth: 560, margin: "0 auto 42px" }}>
            {CONFIG.tagline}
          </p>
        </Fade>

        <Fade delay={0.45}>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
              View My Work ↓
            </Button>
            <Button href={`mailto:${CONFIG.email}`} variant="outline">Get In Touch</Button>
          </div>
        </Fade>
      </div>
    </section>
  );
};