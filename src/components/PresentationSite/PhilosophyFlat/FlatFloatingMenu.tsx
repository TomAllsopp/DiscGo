import React from "react";
import "./Flat.css";
import FlatLogButton from "./FlatLogButton";

function FlatFloatingMenu() {
  return (
    <div className="flatFloatingMenu">
      <div className="flatFloatingButton w-100 h-100">Home</div>
      <div className="flatFloatingButton w-100 h-100">Search</div>
      <FlatLogButton />
      <div className="flatFloatingButton w-100 h-100">Friends</div>
      <div
        className="flatFloatingButton w-100 h-100"
        style={{ scale: 1.2, backgroundColor: "#65deff" }}
      >
        Profile
      </div>
    </div>
  );
}

export default FlatFloatingMenu;
