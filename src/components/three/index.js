import "./style.css"

export function Overlay() {
  return (
    <div className="overlay"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        borderRadius: "100%"
      }}
    ></div>
  );
}