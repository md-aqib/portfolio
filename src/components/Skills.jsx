import { useState } from "react";
import { Fade } from "./ui/Fade";
import { Card } from "./ui/Card";
import { SectionTitle } from "./ui/SectionTitle";
import { CONFIG } from "../data/config";

const Pill = ({ name }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ padding: "7px 16px", borderRadius: 30, background: hovered ? "rgba(99,102,241,.2)" : "rgba(255,255,255,.05)", border: `1px solid ${hovered ? "rgba(99,102,241,.5)" : "rgba(255,255,255,.08)"}`, color: hovered ? "#a5b4fc" : "#94a3b8", fontSize: 14, fontWeight: 500, cursor: "default", transition: "all .2s", display: "inline-block" }}
    >
      {name}
    </span>
  );
};

export const Skills = () => (
  <section id="skills" style={{ padding: "100px 24px", background: "rgba(255,255,255,.012)" }}>
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <SectionTitle label="What I Know" title="Skills & Technologies" subtitle="Tools I use to build great products." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 22 }}>
        {CONFIG.skills.map((group, i) => (
          <Fade key={i} delay={i * 0.1}>
            <Card style={{ padding: "26px 28px" }}>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: "#e2e8f0", marginBottom: 18 }}>
                {group.category}
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {group.items.map((item, j) => <Pill key={j} name={item} />)}
              </div>
            </Card>
          </Fade>
        ))}
      </div>
    </div>
  </section>
);