import React from "react";
import { ReactNode } from "react";
import "../../designs/General/InteractableGames.css";

interface InteractableGameCoverProps {
  gameName: string;
  gameCover: string;
  bLogState: boolean;
  logDate: Date;
}

function InteractableGameCover({
  gameName,
  gameCover,
  bLogState,
  logDate,
}: InteractableGameCoverProps) {
  return (
    <button
      className="interactableGameButton  w-100 h-100 object-fit-fill"
      onClick={() => console.log(gameName)}
    >
      <img
        src={gameCover}
        className="interactableGameButtonImage w-100 h-100 object-fit-fill"
        alt={`${gameName} Cover Art`}
      ></img>
    </button>
  );
}

export default InteractableGameCover;
