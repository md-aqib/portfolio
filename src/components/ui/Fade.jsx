import { useInView } from "../../hooks/useInView";

const DIRECTIONS = {
  up:    "translateY(36px)",
  down:  "translateY(-36px)",
  left:  "translateX(-36px)",
  right: "translateX(36px)",
  none:  "none",
};

export const Fade = ({ children, delay = 0, direction = "up", className }) => {
  const [ref, visible] = useInView();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : DIRECTIONS[direction],
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};