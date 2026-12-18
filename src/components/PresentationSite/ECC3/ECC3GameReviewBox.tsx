import "../EAC3/EAC3.css";

interface ECC3GameReviewBoxProps {
  reviewText: string;
}

function ECC3GameReviewBox({ reviewText }: ECC3GameReviewBoxProps) {
  return (
    <div className="ecc3ReviewContainer">
      <div className="ecc3ReviewText">{reviewText}</div>
    </div>
  );
}

export default ECC3GameReviewBox;
