import React from "react";
import { type ReactNode } from "react";
import "./EAC2.css";
import "../PhilosophyFlat/Flat.css";

interface EAC2ListSectionProps {
  children: ReactNode;
  gameSRC1: string;
  gameSRC2: string;
  gameSRC3: string;
  endPaddingSize: number;
}

function EAC2ListSection({
  children,
  gameSRC1,
  gameSRC2,
  gameSRC3,
  endPaddingSize,
}: EAC2ListSectionProps) {
  return (
    <div
      className="eac2Container m-0"
      style={{ paddingBottom: endPaddingSize }}
    >
      <div className="eac2ListContainer m-0">
        <div className="row mt-3">
          <h2 className="eac2ListTitle"> {children} </h2>
        </div>
        <div className="row m-0 mb-3">
          <div className="col">
            {/*This is where gameSRC1 will be*/}

            <img src={gameSRC1} className="flatGameIconWhite"></img>
          </div>
          <div className="col">
            {/*This is where gameSRC2 will be*/}

            <img src={gameSRC2} className="flatGameIconWhite"></img>
          </div>
          <div className="col">
            {/*This is where gameSRC3 will be*/}

            <img src={gameSRC3} className="flatGameIconWhite"></img>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EAC2ListSection;
