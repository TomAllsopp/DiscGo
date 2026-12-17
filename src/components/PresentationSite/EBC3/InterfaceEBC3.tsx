import "../EAC3/EAC3.css";

import GlassFloatingMenu from "../PhilosophyGlass/GlassFloatingMenu";
import EBC3NewsTab from "./EBC3NewsTab";
import EBC3RecentGames from "./EBC3RecentGames";
import EBC3SearchBox from "./EBC3SearchBox";

function InterfaceEBC3() {
  let RecentGamesSSRCArray = [
    "Placeholder",
    "Placeholder",
    "Placeholder",
    "Placeholder",
    "Placeholder",
    "Placeholder",
    "Placeholder",
    "Placeholder",
  ];

  let newsThumbnailA = "S";
  let newsThumbnailB = "S";

  return (
    <div className="ebc3NewsBackground">
      <div className="eac3Container d-flex flex-column">
        <EBC3SearchBox />
        <EBC3NewsTab
          newsThumbnail1={newsThumbnailA}
          newsText1=""
          newsThumbnail2={newsThumbnailB}
          newsText2=""
        />
        <EBC3RecentGames recentGames={RecentGamesSSRCArray} />
        <GlassFloatingMenu />
      </div>
    </div>
  );
}

export default InterfaceEBC3;
