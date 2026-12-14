import React from "react";
import "./Skeuomorphic.css";
import SkeuomorphicLogButton from "./SkeuomorphicLogButton";

function SkeuomorphicFloatingMenu() {
  return (
    <div className="skeumorphicFloatingMenu">
      <div className="skeuomorphicFloatingButton w-100 h-100">Home</div>
      <div className="skeuomorphicFloatingButton w-100 h-100">Search</div>
      <SkeuomorphicLogButton />
      <div className="skeuomorphicFloatingButton w-100 h-100">Friends</div>
      <div
        className="skeuomorphicFloatingButton w-100 h-100"
        style={{ scale: 1.2, backgroundColor: "#ffffff" }}
      >
        Profile
      </div>
    </div>
  );
}

export default SkeuomorphicFloatingMenu;
