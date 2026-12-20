import "../EAC2/EAC2.css";
import ECC2GameEntryDetails from "./ECC2GameEntryDetails";
import ECC2GameReviewBox from "./ECC2GameReviewBox";
import ECC2GameScoringBar from "./ECC2GameScoringBar";
import ECC2LargeLogSubmitButton from "./ECC2LargeLogSubmitButton";

interface ECC2LogPageProps {
  logGameSRC: string;
  gameName: string;
  gameScore: string;
  gameReview: string;
  gameDetailColour: string;
}

function ECC2LogPage({
  logGameSRC,
  gameName,
  gameScore,
  gameReview,
  gameDetailColour,
}: ECC2LogPageProps) {
  return (
    <div className="eac2Container">
      <div className="ecc2LogContainer">
        <ECC2GameEntryDetails
          gameSRC={logGameSRC}
          gameColour={gameDetailColour}
        />
        <div className="ecc2LogText">{gameName}</div>
        <ECC2GameScoringBar score={gameScore} />
        <ECC2GameReviewBox reviewText={gameReview} />
        <ECC2LargeLogSubmitButton />
      </div>
    </div>
  );
}

export default ECC2LogPage;
