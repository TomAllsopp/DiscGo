import React from "react";
import { type ReactNode } from "react";
import "../../designs/MainPage/MainPage.css";

interface MainPageSectionBlocksProps {
  children: ReactNode;
  bIsHeading: boolean;
}

function MainPageSectionBlocks({
  children,
  bIsHeading: bIsTitle,
}: MainPageSectionBlocksProps) {
  return (
    <div>
      <div className={bIsTitle ? "titleTextContainer" : "simpleTextContainer"}>
        {children}
      </div>
    </div>
  );
}

export default MainPageSectionBlocks;
