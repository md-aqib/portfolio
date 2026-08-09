import { useState } from "react";
import { Fade } from "./ui/Fade";
import { Card } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { SectionTitle } from "./ui/SectionTitle";
import { CONFIG } from "../data/config";

const ProjectCard = ({ project, delay }) => (
  <Fade delay={delay}>
    <Card style={{ padding: 28, display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <span style={{ fontSize: 34 }}>{project.emoji}</span>
        <Badge color={project.color}>{project.category}</Badge>
      </div>
      <h3 style={{ fontSize: 19, fontWeight: 800, color: "#f1f5f9", marginBottom: 10 }}>{project.title}</h3>
      <p style={{ color: "#94a3b8", lineHeight: 1.72, fontSize: 14, flex: 1 }}>{project.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 18 }}>
        {project.tech.map((t, i) => (
          <span key={i} style={{ fontSize: 12, color: "#64748b", background: "rgba(255,255,255,.05)", padding: "3px 10px", borderRadius: 6 }}>{t}</span>
        ))}
      </div>
      <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
        <Button href={project.live} variant="ghost" small style={{ flex: 1, justifyContent: "center" }}>Live ↗</Button>
        <Button href={project.github} variant="outline" small style={{ flex: 1, justifyContent: "center" }}>GitHub</Button>
      </div>
    </Card>
  </Fade>
);

export const Projects = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(CONFIG.projects.map((p) => p.category))];
  const visible = filter === "All" ? CONFIG.projects : CONFIG.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionTitle label="My Work" title="Featured Projects" subtitle="From idea to shipped product." />
        <Fade>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 48 }}>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)} style={{ padding: "8px 20px", borderRadius: 30, border: `1px solid ${filter === cat ? "rgba(99,102,241,.6)" : "rgba(255,255,255,.1)"}`, background: filter === cat ? "rgba(99,102,241,.18)" : "transparent", color: filter === cat ? "#a5b4fc" : "#64748b", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                {cat}
              </button>
            ))}
          </div>
        </Fade>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 22 }}>
          {visible.map((p, i) => <ProjectCard key={p.id} project={p} delay={i * 0.07} />)}
        </div>
      </div>
    </section>
  );
};