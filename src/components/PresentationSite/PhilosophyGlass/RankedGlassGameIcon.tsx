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
      className="glassGameUnit d-flex flex-column m-0"
      style={{ "--rarity-colour": `${gameRarity}` } as React.CSSProperties}
    >
      <div className="col glassGameIconWrapper">
        <img
          src={gameSRC}
          className="glassGameIcon w-100 h-100"
          style={
            { "--rarity-glasscolour": `${gameRarity}` } as React.CSSProperties
          }
        ></img>
      </div>
    </div>
  );
}

export default RankedGlassGameIcon;
