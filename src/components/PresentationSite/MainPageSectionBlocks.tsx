import React from "react";
import { ReactNode } from "react";
import "../../designs/MainPage/MainPage.css";

interface MainPageSectionBlocksProps {
  children: ReactNode;
}

function MainPageSectionBlocks({ children }: MainPageSectionBlocksProps) {
  return (
    <div>
      <div className="simpleTextContainer">{children}</div>
    </div>
  );
}

export default MainPageSectionBlocks;
