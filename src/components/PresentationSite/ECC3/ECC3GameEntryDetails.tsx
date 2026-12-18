import "../EAC3/EAC3.css";
import RankedGlassGameIcon from "../PhilosophyGlass/RankedGlassGameIcon";

interface ECC3GameEntryDetailsProps {
  gameSRC: string;
  gameColour: string;
}

function ECC3GameEntryDetails({
  gameSRC,
  gameColour,
}: ECC3GameEntryDetailsProps) {
  let newsButtonIconSRC = "https://cdn-icons-png.flaticon.com/512/71/71403.png";
  let listButtonIconSRC =
    "https://images.icon-icons.com/1339/PNG/512/viewlist_87478.png";

  return (
    <div className="ecc3GameEntryContainer">
      <div
        className="ecc3NewsEntryButton"
        style={
          {
            "--newsIcon": `url("${newsButtonIconSRC}")`,
          } as React.CSSProperties
        }
      />
      <div className="ecc3GameEntryIconWrapper">
        <RankedGlassGameIcon gameRarity={gameColour} gameSRC={gameSRC} />
      </div>
      <div
        className="ecc3ListEntryButton"
        style={
          {
            "--listIcon": `url("${listButtonIconSRC}")`,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

export default ECC3GameEntryDetails;
