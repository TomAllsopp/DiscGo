import React from "react";
import GameIconCartridge from "../PhilosophySkeuomorphic/GameIconCartridge";
import "./EAC3.css";

interface EAC3RankingSectionProps {
  goldRankColor: string;
  silverRankColour: string;
  bronzeRankColor: string;
  goldRankSRC: string;
  silverRankSRC: string;
  bronzeRankSRC: string;
  cartridgeDefault: string;
}

function EAC3RankingSection({
  goldRankColor,
  goldRankSRC,
  silverRankColour,
  silverRankSRC,
  bronzeRankSRC,
  bronzeRankColor,
  cartridgeDefault,
}: EAC3RankingSectionProps) {
  return (
    <div className="eac3Container p-0">
      <div className="row eac3RankingContainer">
        <div className="col eac3RankingSilver">
          <GameIconCartridge
            gameSRC={silverRankSRC}
            gameDefault={cartridgeDefault}
            gameRarity={silverRankColour}
            cartridgeHeight={20}
            cartridgeTiling={5}
          />
        </div>
        <div className="col eac3RankingGold">
          <GameIconCartridge
            gameSRC={goldRankSRC}
            gameDefault={cartridgeDefault}
            gameRarity={goldRankColor}
            cartridgeHeight={20}
            cartridgeTiling={5}
          />
        </div>
        <div className="col eac3RankingBronze">
          <GameIconCartridge
            gameSRC={bronzeRankSRC}
            gameDefault={cartridgeDefault}
            gameRarity={bronzeRankColor}
            cartridgeHeight={20}
            cartridgeTiling={5}
          />
        </div>
      </div>
    </div>
  );
}

export default EAC3RankingSection;
