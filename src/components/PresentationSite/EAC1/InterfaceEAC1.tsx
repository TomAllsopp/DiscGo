import React from "react";
import EAC1ListSection from "./EAC1ListSection";
import EAC1ProfileSection from "./EAC1ProfileSection";
import EAC1RankingSection from "./EAC1RankingSection";

function InterfaceEAC1() {
  return (
    <div className="eac1Container">
      <div className="row m-0">
        <EAC1ProfileSection></EAC1ProfileSection>
      </div>
      <div className="row m-0">
        <EAC1RankingSection
          goldRankColor="E99D29"
          goldRankSRC="https://images.launchbox-app.com/6729485f-ae47-4915-8dd7-2b1584050d4b.jpg"
          silverRankColour="A2DCED"
          silverRankSRC="https://images.launchbox-app.com//0227f584-b669-4e52-ab97-27faa4c917ca.jpg"
          bronzeRankColor="E0863A"
          bronzeRankSRC="https://gamesdb-images.launchbox-app.com/r2_9419f74b-19f9-4d00-9d2d-1ffa650c893f.jpghttps://images.launchbox-app.com//0227f584-b669-4e52-ab97-27faa4c917ca.jpg"
        ></EAC1RankingSection>
      </div>
      <div className="row mt-0 mb-0">
        <EAC1ListSection
          gameSRC1="https://images.launchbox-app.com//0ba7f44f-739e-4aa1-b52a-c7423fff3d1f.jpg"
          gameSRC2="https://images.launchbox-app.com//0227f584-b669-4e52-ab97-27faa4c917ca.jpg"
          gameSRC3="https://gamesdb-images.launchbox-app.com/r2_8e5ff64c-dbb0-4dab-967c-54b50a63a83c.jpg"
        >
          {" "}
          Activity{" "}
        </EAC1ListSection>
      </div>
      <div className="row mt-0 mb-0">
        <EAC1ListSection
          gameSRC1="https://images.launchbox-app.com/6729485f-ae47-4915-8dd7-2b1584050d4b.jpg"
          gameSRC2="https://images.launchbox-app.com//0227f584-b669-4e52-ab97-27faa4c917ca.jpg"
          gameSRC3="https://gamesdb-images.launchbox-app.com/r2_9419f74b-19f9-4d00-9d2d-1ffa650c893f.jpg"
        >
          Ranking
        </EAC1ListSection>
      </div>
    </div>
  );
}

export default InterfaceEAC1;
