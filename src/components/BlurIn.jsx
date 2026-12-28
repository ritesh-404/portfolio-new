// Fades a block in from blurred. Styles: styles/animations.css (.blur-in)
const STEP_MS = 140; // gap between one block starting and the next

export default function BlurIn({ id, show, step = 0, className = "", children }) {
  return (
    <div
      id={id}
      className={`blur-in ${show ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: show ? `${step * STEP_MS}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
