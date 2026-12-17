import "../EAC2/EAC2.css";

import FlatFloatingMenu from "../PhilosophyFlat/FlatFloatingMenu";
import EBC2NewsTab from "./EBC2NewsTab";
import EBC2RecentGames from "./EBC2RecentGames";
import EBC2SearchBox from "./EBC2SearchBox";

function InterfaceEBC2() {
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
    <div className="eac2Container d-flex flex-column">
      <EBC2SearchBox />
      <EBC2NewsTab
        newsThumbnail1={newsThumbnailA}
        newsText1=""
        newsThumbnail2={newsThumbnailB}
        newsText2=""
      />
      <EBC2RecentGames recentGames={RecentGamesSSRCArray} />
      <FlatFloatingMenu />
    </div>
  );
}

export default InterfaceEBC2;
