import React from "react";

interface EAC1RankingSectionProps {
  goldRankColor: string;
  silverRankColour: string;
  bronzeRankColor: string;
  goldRankSRC: string;
  silverRankSRC: string;
  bronzeRankSRC: string;
}

function EAC1RankingSection({
  goldRankColor,
  goldRankSRC,
  silverRankColour,
  silverRankSRC,
  bronzeRankSRC,
  bronzeRankColor,
}: EAC1RankingSectionProps) {
  return (
    <div className="eac1Container p-0 m-0">
      <div
        style={{
          backgroundColor: "#ffffff",
          height: 200,
          alignContent: "center",
          justifyContent: "center",
          display: "flex",
          flexGrow: 1,
        }}
      >
        {" "}
        {goldRankColor}
      </div>
    </div>
  );
}

export default EAC1RankingSection;
