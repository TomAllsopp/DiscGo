import "./Flat.css";
import FlatLogButton from "./FlatLogButton";

function FlatFloatingMenu() {
  return (
    <div className="flatFloatingMenu">
      <div className="flatFloatingButton w-100 h-100">. . .</div>
      <div className="flatFloatingButton w-100 h-100">. . .</div>
      <FlatLogButton />
      <div className="flatFloatingButton w-100 h-100">. . .</div>
      <div
        className="flatFloatingButton w-100 h-100"
        style={{ scale: 1.2, backgroundColor: "#65deff" }}
      >
        . . .
      </div>
    </div>
  );
}

export default FlatFloatingMenu;
