import React from "react";
import { type ReactNode } from "react";
import "./EAC3.css";
import "../PhilosophyGlass/Glass.css";

interface EAC3ListSectionProps {
  children: ReactNode;
  gameSRC1: string;
  gameSRC2: string;
  gameSRC3: string;
  endPaddingSize: number;
}

function EAC3ListSection({
  children,
  gameSRC1,
  gameSRC2,
  gameSRC3,
  endPaddingSize,
}: EAC3ListSectionProps) {
  return (
    <div
      className="eac3Container m-0"
      style={{ paddingBottom: endPaddingSize }}
    >
      <div className="eac3ListContainer m-0">
        <div className="row mt-3">
          <h2 className="eac3ListTitle"> {children} </h2>
        </div>
        <div className="row m-0 mb-3">
          <div className="col">
            {/*This is where gameSRC1 will be*/}
            <div className="glassImageWrapper">
              <img src={gameSRC1} className="glassGameIcon"></img>
            </div>
          </div>
          <div className="col">
            {/*This is where gameSRC2 will be*/}
            <div className="glassImageWrapper">
              <img src={gameSRC2} className="glassGameIcon"></img>
            </div>
          </div>
          <div className="col">
            {/*This is where gameSRC3 will be*/}
            <div className="glassImageWrapper">
              <img src={gameSRC3} className="glassGameIcon"></img>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EAC3ListSection;
