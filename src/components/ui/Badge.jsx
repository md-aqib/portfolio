export const Badge = ({ children, color = "#6366f1" }) => (
  <span style={{
    background: color + "22", color,
    border: `1px solid ${color}44`,
    borderRadius: 20, padding: "3px 12px",
    fontSize: 12, fontWeight: 600,
  }}>
    {children}
  </span>
);