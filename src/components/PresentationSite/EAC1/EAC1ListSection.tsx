import React from "react";
import { type ReactNode } from "react";
import "./EAC1.css";
import "../PhilosophySkeuomorphic/Skeuomorphic.css";

interface EAC1ListSectionProps {
  children: ReactNode;
  gameSRC1: string;
  gameSRC2: string;
  gameSRC3: string;
  endPaddingSize: number;
}

function EAC1ListSection({
  children,
  gameSRC1,
  gameSRC2,
  gameSRC3,
  endPaddingSize,
}: EAC1ListSectionProps) {
  return (
    <div
      className="eac1Container m-0"
      style={{ paddingBottom: endPaddingSize }}
    >
      <div className="eac1ListContainer m-0">
        <div className="row mt-3">
          <h2 className="eac1ListTitle"> {children} </h2>
        </div>
        <div className="row m-0 mb-3">
          <div className="col">
            {/*This is where gameSRC1 will be*/}
            <div className="skeuomorphImageWrapper">
              <img src={gameSRC1} className="skeuomorphGameIcon"></img>
            </div>
          </div>
          <div className="col">
            {/*This is where gameSRC2 will be*/}
            <div className="skeuomorphImageWrapper">
              <img src={gameSRC2} className="skeuomorphGameIcon"></img>
            </div>
          </div>
          <div className="col">
            {/*This is where gameSRC3 will be*/}
            <div className="skeuomorphImageWrapper">
              <img src={gameSRC3} className="skeuomorphGameIcon"></img>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EAC1ListSection;
