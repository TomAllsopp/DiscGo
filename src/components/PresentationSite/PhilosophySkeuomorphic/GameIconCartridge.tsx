import CartridgeRectangle from "./CartridgeRectangle";
import "./Skeuomorphic.css";

interface GameIconCartridgeProps {
  gameSRC: string;
  gameRarity: string;
  gameDefault: string;
  cartridgeTiling: number;
  cartridgeHeight: number;
}

function GameIconCartridge({
  gameSRC,
  gameDefault,
  gameRarity,
  cartridgeTiling,
  cartridgeHeight,
}: GameIconCartridgeProps) {
  return (
    <div className="cartridgeUnit d-flex flex-column p-0 m-0">
      <div className="col">
        <div
          className="cartridgeGameWrapper w-100 h-100"
          style={{ "--rarity-color": `${gameRarity}` } as React.CSSProperties}
        >
          <img src={gameSRC} className="cartridgeGameIcon w-100 h-100"></img>
        </div>
      </div>
      <div className="cartridgeBottomWrapper w-100">
        <CartridgeRectangle
          cartridgeDefault={gameDefault}
          cartridgeRarity={gameRarity}
          cartridgeHeight={cartridgeHeight}
          tilingAmount={cartridgeTiling}
        />
      </div>
    </div>
  );
}

export default GameIconCartridge;
