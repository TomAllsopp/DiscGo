import "./Skeuomorphic.css";

function SkeuomorphicFloatingMenuNoCentre() {
  return (
    <div className="skeumorphicFloatingMenu">
      <div className="skeuomorphicFloatingButton w-100 h-100">. . .</div>
      <div className="skeuomorphicFloatingButton w-100 h-100">. . .</div>
      <div className="skeuomorphicFloatingButton w-100 h-100">. . .</div>
      <div
        className="skeuomorphicFloatingButton w-100 h-100"
        style={{ scale: 1.2, backgroundColor: "#ffffff" }}
      >
        . . .
      </div>
    </div>
  );
}

export default SkeuomorphicFloatingMenuNoCentre;
