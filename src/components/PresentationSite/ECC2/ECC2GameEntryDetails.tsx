import "../EAC2/EAC2.css";
import RankedGameIcon from "../PhilosophyFlat/RankedGameIcon";

interface ECC2GameEntryDetailsProps {
  gameSRC: string;
  gameColour: string;
}

function ECC2GameEntryDetails({
  gameSRC,
  gameColour,
}: ECC2GameEntryDetailsProps) {
  let newsButtonIconSRC = "https://cdn-icons-png.flaticon.com/512/71/71403.png";
  let listButtonIconSRC =
    "https://images.icon-icons.com/1339/PNG/512/viewlist_87478.png";

  return (
    <div className="ecc2GameEntryContainer">
      <div
        className="ecc2NewsEntryButton"
        style={
          {
            "--newsIcon": `url("${newsButtonIconSRC}")`,
          } as React.CSSProperties
        }
      />
      <div className="ecc2GameEntryIconWrapper">
        <RankedGameIcon gameRarity={gameColour} gameSRC={gameSRC} />
      </div>
      <div
        className="ecc2ListEntryButton"
        style={
          {
            "--listIcon": `url("${listButtonIconSRC}")`,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

export default ECC2GameEntryDetails;
