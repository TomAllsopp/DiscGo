import "./Glass.css";
import GlassLogButton from "./GlassLogButton";

function GlassFloatingMenu() {
  return (
    <div className="glassFloatingMenu">
      <div className="glassFloatingButton w-100 h-100">. . .</div>
      <div className="glassFloatingButton w-100 h-100">. . .</div>
      <GlassLogButton />
      <div className="glassFloatingButton w-100 h-100">. . .</div>
      <div
        className="glassFloatingButton w-100 h-100"
        style={{ scale: 1.2, backgroundColor: "#75acbe7d" }}
      >
        . . .
      </div>
    </div>
  );
}

export default GlassFloatingMenu;
