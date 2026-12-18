import React from "react";
import "../EAC1/EAC1.css";
import GameIconCartridge from "../PhilosophySkeuomorphic/GameIconCartridge";

interface ECC1GameEntryDetailsProps {
  gameSRC: string;
  gameColour: string;
}

function ECC1GameEntryDetails({
  gameSRC,
  gameColour,
}: ECC1GameEntryDetailsProps) {
  let newsButtonIconSRC = "https://cdn-icons-png.flaticon.com/512/71/71403.png";
  let listButtonIconSRC =
    "https://images.icon-icons.com/1339/PNG/512/viewlist_87478.png";

  return (
    <div className="ecc1GameEntryContainer">
      <div
        className="ecc1NewsEntryButton"
        style={
          {
            "--newsIcon": `url("${newsButtonIconSRC}")`,
          } as React.CSSProperties
        }
      />
      <div className="ecc1GameEntryIconWrapper">
        <GameIconCartridge
          cartridgeHeight={10}
          cartridgeTiling={5}
          gameDefault="#5e5c5c"
          gameRarity={gameColour}
          gameSRC={gameSRC}
        />
      </div>
      <div
        className="ecc1ListEntryButton"
        style={
          {
            "--listIcon": `url("${listButtonIconSRC}")`,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

export default ECC1GameEntryDetails;
