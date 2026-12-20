import "../EAC2/EAC2.css";

interface ECC2GameScoringBarProps {
  score: string;
}

function ECC2GameScoringBar({ score }: ECC2GameScoringBarProps) {
  return (
    <div className="ecc2ScoreBar">
      <div className="ecc2ScoreCircle">
        <div className="ecc2ScoreCircleText">{score}</div>
      </div>
    </div>
  );
}

export default ECC2GameScoringBar;
