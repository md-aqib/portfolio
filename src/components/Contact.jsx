import { useState } from "react";
import { Fade } from "./ui/Fade";
import { Card } from "./ui/Card";
import { SectionTitle } from "./ui/SectionTitle";
import { CONFIG } from "../data/config";

export const Contact = () => {
  const [vals, setVals] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setVals((v) => ({ ...v, [key]: e.target.value }));

  const handleSubmit = () => {
    if (!vals.name || !vals.email || !vals.message) return;
    // Wire up EmailJS here: emailjs.send(...)
    setSent(true);
    setVals({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3500);
  };

  const inputStyle = { width: "100%", padding: "13px 17px", borderRadius: 10, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", color: "#e2e8f0", fontSize: 15, outline: "none", fontFamily: "inherit", boxSizing: "border-box" };

  return (
    <section id="contact" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <SectionTitle label="Say Hello" title="Get In Touch" subtitle="Have a project in mind? I'll reply within 24 hours." />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 28, alignItems: "start" }}>
          <Fade direction="left">
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[["✉️","Email",CONFIG.email,`mailto:${CONFIG.email}`],["🐙","GitHub","github.com",CONFIG.github],["💼","LinkedIn","linkedin.com",CONFIG.linkedin]].map(([icon,label,val,href], i) => (
                <a key={i} href={href} style={{ textDecoration: "none" }}>
                  <Card style={{ padding: "15px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontSize: 22 }}>{icon}</span>
                    <div>
                      <div style={{ fontSize: 11, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
                      <div style={{ fontSize: 13, color: "#a5b4fc", marginTop: 3 }}>{val}</div>
                    </div>
                  </Card>
                </a>
              ))}
            </div>
          </Fade>

          <Fade direction="right" delay={0.1}>
            <Card style={{ padding: 30 }} hover={false}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "36px 0" }}>
                  <div style={{ fontSize: 46 }}>🎉</div>
                  <h3 style={{ color: "#a5b4fc", marginTop: 14 }}>Message Sent!</h3>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <input placeholder="Your name" value={vals.name} onChange={set("name")} style={inputStyle} />
                  <input placeholder="Your email" value={vals.email} onChange={set("email")} style={inputStyle} />
                  <textarea placeholder="Your message…" value={vals.message} onChange={set("message")} rows={5} style={{ ...inputStyle, resize: "vertical" }} />
                  <button onClick={handleSubmit} style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", padding: "13px 26px", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                    Send Message →
                  </button>
                </div>
              )}
            </Card>
          </Fade>
        </div>
      </div>
    </section>
  );
};