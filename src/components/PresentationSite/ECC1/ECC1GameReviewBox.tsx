import "../EAC1/EAC1.css";

interface ECC1GameReviewBoxProps {
  reviewText: string;
}

function ECC1GameReviewBox({ reviewText }: ECC1GameReviewBoxProps) {
  return (
    <div className="ecc1ReviewContainer">
      <div className="ecc1ReviewText">{reviewText}</div>
    </div>
  );
}

export default ECC1GameReviewBox;
