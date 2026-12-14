import React from "react";
import "./EAC2.css";
import RankedGameIcon from "../PhilosophyFlat/RankedGameIcon";

interface EAC2RankingSectionProps {
  goldRankColor: string;
  silverRankColour: string;
  bronzeRankColor: string;
  goldRankSRC: string;
  silverRankSRC: string;
  bronzeRankSRC: string;
}

function EAC2RankingSection({
  goldRankColor,
  goldRankSRC,
  silverRankColour,
  silverRankSRC,
  bronzeRankSRC,
  bronzeRankColor,
}: EAC2RankingSectionProps) {
  return (
    <div className="eac2Container p-0">
      <div className="row eac2RankingContainer">
        <div className="col eac2RankingSilver">
          <RankedGameIcon
            gameSRC={silverRankSRC}
            gameRarity={silverRankColour}
          />
        </div>
        <div className="col eac2RankingGold">
          <RankedGameIcon gameSRC={goldRankSRC} gameRarity={goldRankColor} />
        </div>
        <div className="col eac2RankingBronze">
          <RankedGameIcon
            gameSRC={bronzeRankSRC}
            gameRarity={bronzeRankColor}
          />
        </div>
      </div>
    </div>
  );
}

export default EAC2RankingSection;
