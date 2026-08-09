import { useState } from "react";

export const Card = ({ children, style = {}, hover = true }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${hovered ? "rgba(99,102,241,.5)" : "rgba(255,255,255,.08)"}`,
        borderRadius: 16,
        backdropFilter: "blur(12px)",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 20px 40px rgba(99,102,241,.15)" : "0 4px 20px rgba(0,0,0,.2)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};