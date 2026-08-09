import { useState } from "react";

export const Button = ({ children, href, onClick, variant = "primary", small = false }) => {
  const [hovered, setHovered] = useState(false);

  const base = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: small ? "8px 18px" : "12px 26px",
    borderRadius: 10, fontWeight: 700,
    fontSize: small ? 13 : 15,
    textDecoration: "none", cursor: "pointer",
    transition: "all 0.25s", border: "none", fontFamily: "inherit",
  };

  const variants = {
    primary: { background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", boxShadow: "0 4px 20px rgba(99,102,241,.35)" },
    outline: { background: "transparent", color: "#a5b4fc", border: "1.5px solid rgba(99,102,241,.5)" },
    ghost:   { background: "rgba(99,102,241,.1)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,.2)" },
  };

  const hoverStyle = hovered ? { filter: "brightness(1.15)", transform: "translateY(-2px)" } : {};
  const style = { ...base, ...variants[variant], ...hoverStyle };

  if (href) {
    return <a href={href} style={style} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>{children}</a>;
  }
  return <button onClick={onClick} style={style} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>{children}</button>;
};