import RankedGlassGameIcon from "../PhilosophyGlass/RankedGlassGameIcon";
import GameIconCartridge from "../PhilosophySkeuomorphic/GameIconCartridge";
import "./EAC3.css";

interface EAC3RankingSectionProps {
  goldRankColor: string;
  silverRankColour: string;
  bronzeRankColor: string;
  goldRankSRC: string;
  silverRankSRC: string;
  bronzeRankSRC: string;
}

function EAC3RankingSection({
  goldRankColor,
  goldRankSRC,
  silverRankColour,
  silverRankSRC,
  bronzeRankSRC,
  bronzeRankColor,
}: EAC3RankingSectionProps) {
  return (
    <div className="eac3Container p-0">
      <div className="eac3BackgroundContainer">
        <div className="row eac3RankingContainer">
          <div className="col eac3RankingSilver">
            <RankedGlassGameIcon
              gameSRC={silverRankSRC}
              gameRarity={silverRankColour}
            />
          </div>
          <div className="col eac3RankingGold">
            <RankedGlassGameIcon
              gameSRC={goldRankSRC}
              gameRarity={goldRankColor}
            />
          </div>
          <div className="col eac3RankingBronze">
            <RankedGlassGameIcon
              gameSRC={bronzeRankSRC}
              gameRarity={bronzeRankColor}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default EAC3RankingSection;
