import "../EAC3/EAC3.css";

import GlassFloatingMenu from "../PhilosophyGlass/GlassFloatingMenu";
import EBC3NewsTab from "./EBC3NewsTab";
import EBC3RecentGames from "./EBC3RecentGames";
import EBC3SearchBox from "./EBC3SearchBox";

function InterfaceEBC3() {
  let RecentGamesSSRCArray = [
    "https://gamesdb-images.launchbox-app.com/r2_ed47cdcd-b29f-4b65-b7f1-f76ea993c647.jpg",
    "https://images.launchbox-app.com//9e9785ad-6128-48e0-bccc-bfb3f02f9ec1.png",
    "https://images.launchbox-app.com//f6f9408b-2fe1-4062-9395-efc6b5b6297f.jpg",
    "https://gamesdb-images.launchbox-app.com/r2_aa233d05-26a7-4961-b35f-1564343c19f6.jpg",
    "https://images.launchbox-app.com//6e3f1004-f46a-4b53-9fce-48fce7458aaf.jpg",
    "https://images.launchbox-app.com//fbe3b14e-3a06-49d3-9b85-ac7bd8e378db.jpg",
    "https://images.launchbox-app.com//b17a0804-5dab-49e5-9f3f-3218df017ef7.png",
    "https://images.launchbox-app.com//7f99f7ba-6394-48cc-ab43-2205e1f389fb.jpg",
    "https://images.launchbox-app.com//2fc83a46-2997-40ad-8d1e-0413287e3dc3.jpg",
  ];

  let newsThumbnailA =
    "https://assets-prd.ignimgs.com/2026/12/16/lookback-lookforward-gta6-deck-1797457723324.jpg?crop=3%3A5&width=309&height=514&dpr=2&format=jpg&auto=webp&quality=80";
  let newsThumbnailB =
    "https://www.gamespot.com/wp-content/uploads/2026/12/GTA-6-Zelda_6ffbc0.jpg?resize=1500,840";

  return (
    <div className="ebc3NewsBackground">
      <div className="eac3Container d-flex flex-column">
        <EBC3SearchBox />
        <EBC3NewsTab
          newsThumbnail1={newsThumbnailA}
          newsText1="What to Expect from GTA 6 in 2027"
          newsPublisher1="IGN"
          newsThumbnail2={newsThumbnailB}
          newsText2="GTA 6 and Zelda Basically Carried THe US Gaming Industry Through November"
          newsPublisher2="Gamespot"
        />
        <EBC3RecentGames recentGames={RecentGamesSSRCArray} />
        <GlassFloatingMenu />
      </div>
    </div>
  );
}

export default InterfaceEBC3;
