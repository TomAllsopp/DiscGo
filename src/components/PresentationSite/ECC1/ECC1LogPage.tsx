import "../EAC1/EAC1.css";
import ECC1GameEntryDetails from "./ECC1GameEntryDetails";
import ECC1GameReviewBox from "./ECC1GameReviewBox";
import ECC1GameScoringBar from "./ECC1GameScoringBar";
import ECC1LargeLogSubmitButton from "./ECC1LargeLogSubmitButton";

interface ECC1LogPageProps {
  logGameSRC: string;
  gameName: string;
  gameScore: string;
  gameReview: string;
  gameDetailColour: string;
}

function ECC1LogPage({
  logGameSRC,
  gameName,
  gameScore,
  gameReview,
  gameDetailColour,
}: ECC1LogPageProps) {
  return (
    <div className="eac1Container">
      <div className="ecc1LogContainer">
        <ECC1GameEntryDetails
          gameSRC={logGameSRC}
          gameColour={gameDetailColour}
        />
        <div className="ecc1LogText">{gameName}</div>
        <ECC1GameScoringBar score={gameScore} />
        <ECC1GameReviewBox reviewText={gameReview} />
        <ECC1LargeLogSubmitButton />
      </div>
    </div>
  );
}

export default ECC1LogPage;
