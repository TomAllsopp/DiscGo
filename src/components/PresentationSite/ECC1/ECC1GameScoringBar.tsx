import "../EAC1/EAC1.css";

interface ECC1GameScoringBarProps {
  score: string;
}

function ECC1GameScoringBar({ score }: ECC1GameScoringBarProps) {
  return (
    <div className="ecc1ScoreBar">
      <div className="ecc1ScoreCircle">
        <div className="ecc1ScoreCircleText">{score}</div>
      </div>
    </div>
  );
}

export default ECC1GameScoringBar;
