import "../EAC3/EAC3.css";
import ECC3GameEntryDetails from "./ECC3GameEntryDetails";
import ECC3GameReviewBox from "./ECC3GameReviewBox";
import ECC3GameScoringBar from "./ECC3GameScoringBar";
import ECC3LargeLogSubmitButton from "./ECC3LargeLogSubmitButton";

interface ECC3LogPageProps {
  logGameSRC: string;
  gameName: string;
  gameScore: number;
  gameReview: string;
  gameDetailColour: string;
}

function ECC3LogPage({
  logGameSRC,
  gameName,
  gameScore,
  gameReview,
  gameDetailColour,
}: ECC3LogPageProps) {
  return (
    <div className="eac3Container">
      <div className="ecc3LogContainer">
        <ECC3GameEntryDetails
          gameSRC={logGameSRC}
          gameColour={gameDetailColour}
        />
        <div className="ecc3LogText">{gameName}</div>
        <ECC3GameScoringBar score={gameScore} />
        <ECC3GameReviewBox reviewText={gameReview} />
        <ECC3LargeLogSubmitButton />
      </div>
    </div>
  );
}

export default ECC3LogPage;
