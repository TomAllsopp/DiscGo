import React from "react";
import "./Skeuomorphic.css";

interface CartridgeRectangleProps {
  tilingAmount: number;
  cartridgeRarity: string;
  cartridgeDefault: string;
  cartridgeHeight: number;
}

function CartridgeRectangle({
  tilingAmount,
  cartridgeDefault,
  cartridgeRarity,
  cartridgeHeight,
}: CartridgeRectangleProps) {
  const tileCount = tilingAmount * 2 + 1;

  return (
    <div className="cartridgeContainer">
      <div className="row flex-nowrap w-100 m-0">
        {Array.from({ length: tileCount }, (_, index) => {
          const isDefaultCartridge = index % 2 === 0;

          return (
            <div
              key={index}
              className="col m-0 p-0 cartridgeBox"
              style={{
                backgroundColor: isDefaultCartridge
                  ? cartridgeDefault
                  : cartridgeRarity,
                height: cartridgeHeight,
              }}
            ></div>
          );
        })}
      </div>
    </div>
  );
}

export default CartridgeRectangle;
