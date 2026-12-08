import React from "react";
import MainPageSectionBlocks from "./MainPageSectionBlocks";
import MainPageDescriptionBlock from "./MainPageDescriptionBlock";

function MainPage() {
  let questionnaireLink =
    "https://forms.cloud.microsoft/Pages/DesignPageV2.aspx?origin=NeoPortalPage&subpage=design&id=8nivV33IZkS3u2tsyZ7RJJnJfHSy3UJMmvc-aAwX4hFUOEM5WjNES0NCT1ZNNFNRVElLWUNQV1Y2Ti4u";

  return (
    <div className="container">
      <div className="row">
        <MainPageSectionBlocks>
          {" "}
          UI & UX Project: Paired Artefact Presentation Website
        </MainPageSectionBlocks>
      </div>
      <div className="row">
        <MainPageDescriptionBlock buttonLink={questionnaireLink}>
          {" "}
          Welcome to a website created for a Masters Degree, to showcase
          different User Interface Design Philosophise. Paired with this website
          is a survey of which various questions will be asked ab out your
          interpretations and opinions of the following interface examples.
          Thank you for taking the time to engage with study!{" "}
        </MainPageDescriptionBlock>
      </div>
      <div className="row">
        <MainPageSectionBlocks> Interface Example A</MainPageSectionBlocks>
      </div>
      <div className="row">
        <MainPageSectionBlocks> Interface Example B</MainPageSectionBlocks>
      </div>
      <div className="row">
        <MainPageSectionBlocks> Interface Example C</MainPageSectionBlocks>
      </div>
    </div>
  );
}

export default MainPage;
