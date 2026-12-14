import React from "react";
import GameIconCartridge from "../PhilosophySkeuomorphic/GameIconCartridge";
import "./EAC1.css";

interface EAC1RankingSectionProps {
  goldRankColor: string;
  silverRankColour: string;
  bronzeRankColor: string;
  goldRankSRC: string;
  silverRankSRC: string;
  bronzeRankSRC: string;
  cartridgeDefault: string;
}

function EAC1RankingSection({
  goldRankColor,
  goldRankSRC,
  silverRankColour,
  silverRankSRC,
  bronzeRankSRC,
  bronzeRankColor,
  cartridgeDefault,
}: EAC1RankingSectionProps) {
  return (
    <div className="eac1Container p-0">
      <div className="row eac1RankingContainer">
        <div className="col eac1RankingSilver">
          <GameIconCartridge
            gameSRC={silverRankSRC}
            gameDefault={cartridgeDefault}
            gameRarity={silverRankColour}
            cartridgeHeight={20}
            cartridgeTiling={5}
          />
        </div>
        <div className="col eac1RankingGold">
          <GameIconCartridge
            gameSRC={goldRankSRC}
            gameDefault={cartridgeDefault}
            gameRarity={goldRankColor}
            cartridgeHeight={20}
            cartridgeTiling={5}
          />
        </div>
        <div className="col eac1RankingBronze">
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

export default EAC1RankingSection;
