import "../EAC2/EAC2.css";

interface ECC2GameReviewBoxProps {
  reviewText: string;
}

function ECC2GameReviewBox({ reviewText }: ECC2GameReviewBoxProps) {
  return (
    <div className="ecc2ReviewContainer">
      <div className="ecc2ReviewText">{reviewText}</div>
    </div>
  );
}

export default ECC2GameReviewBox;
