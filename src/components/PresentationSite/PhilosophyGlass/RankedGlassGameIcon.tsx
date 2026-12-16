import React from "react";
import "./Glass.css";
import "../EAC3/EAC3.css";

interface RankedGlassGameIconProps {
  gameSRC: string;
  gameRarity: string;
}

function RankedGlassGameIcon({
  gameSRC,
  gameRarity,
}: RankedGlassGameIconProps) {
  return (
    <div
      className="glassGameUnit d-flex flex-column p-0 m-0"
      style={{ "--rarity-color": `${gameRarity}` } as React.CSSProperties}
    >
      <div className="col">
        <img src={gameSRC} className="flatGameIconWhite w-100 h-100"></img>
      </div>
    </div>
  );
}

export default RankedGlassGameIcon;
