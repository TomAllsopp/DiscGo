import "../EAC3/EAC3.css";

interface ECC3GameScoringBarProps {
  score: number;
}

function ECC3GameScoringBar({ score }: ECC3GameScoringBarProps) {
  return (
    <div className="ecc3ScoreBar">
      <div className="ecc3ScoreCircle">
        <div className="ecc3ScoreCircleText">{score}</div>
      </div>
    </div>
  );
}

export default ECC3GameScoringBar;
