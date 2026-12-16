import "./Glass.css";
import GlassLogButton from "./GlassLogButton";

function GlassFloatingMenu() {
  return (
    <div className="glassFloatingMenu">
      <div className="glassFloatingButton w-100 h-100">Home</div>
      <div className="glassFloatingButton w-100 h-100">Search</div>
      <GlassLogButton />
      <div className="glassFloatingButton w-100 h-100">Friends</div>
      <div
        className="glassFloatingButton w-100 h-100"
        style={{ scale: 1.2, backgroundColor: "#ffffff" }}
      >
        Profile
      </div>
    </div>
  );
}

export default GlassFloatingMenu;
