import React from "react";
import "./Flat.css";
import "../EAC2/EAC2.css";

interface RankedGameIconProps {
  gameSRC: string;
  gameRarity: string;
}

function RankedGameIcon({ gameSRC, gameRarity }: RankedGameIconProps) {
  return (
    <div
      className="flatGameUnit d-flex flex-column p-0 m-0"
      style={{ "--rarity-color": `${gameRarity}` } as React.CSSProperties}
    >
      <div className="col">
        <img src={gameSRC} className="flatGameIconWhite w-100 h-100"></img>
      </div>
    </div>
  );
}

export default RankedGameIcon;
