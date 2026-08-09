import { useScrollY } from "../hooks/useScrollY";
import { useActiveSection } from "../hooks/useActiveSection";
import { Button } from "./ui/Button";
import { CONFIG } from "../data/config";

const NAV_LINKS = ["hero", "about", "skills", "projects", "experience", "contact"];

export const Navbar = () => {
  const scrollY = useScrollY();
  const active = useActiveSection(NAV_LINKS);
  const scrolled = scrollY > 50;

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(8,12,20,.88)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,.07)" : "none",
      transition: "all .35s ease", padding: "0 24px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <span onClick={() => scrollTo("hero")} style={{ fontWeight: 900, fontSize: 22, color: "#6366f1", cursor: "pointer" }}>
          {CONFIG.name.split(" ")[0]}.
        </span>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {NAV_LINKS.map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                background: active === id ? "rgba(99,102,241,.15)" : "transparent",
                border: "none", color: active === id ? "#a5b4fc" : "#94a3b8",
                padding: "6px 14px", borderRadius: 8, cursor: "pointer",
                fontWeight: active === id ? 700 : 500, fontSize: 14,
                textTransform: "capitalize", fontFamily: "inherit",
              }}
            >
              {id}
            </button>
          ))}
          <Button href={CONFIG.resume} small style={{ marginLeft: 8 }}>Resume ↗</Button>
        </div>
      </div>
    </nav>
  );
};