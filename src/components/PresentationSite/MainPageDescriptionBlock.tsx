import React, { type ReactNode } from "react";
import "../../designs/MainPage/MainPage.css";

interface MainPageDescriptionBlockProps {
  children: ReactNode;
  buttonLink: string;
}

function MainPageDescriptionBlock({
  children,
  buttonLink,
}: MainPageDescriptionBlockProps) {
  const openLinkInNewTab = (newTabURL: string) => {
    window.open(newTabURL, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <div className="descriptiveTextContainer mx-auto">
        <div className="row d-flex flex-grow Text">
          <div className="col">{children}</div>
        </div>
        <div className="row d-flex flex-container mt-4">
          <div className="col">
            <button
              className="btn btn-success w-100"
              onClick={() => openLinkInNewTab(buttonLink)}
            >
              {" "}
              Questionnaire Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainPageDescriptionBlock;
