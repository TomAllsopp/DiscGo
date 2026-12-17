import "../EAC2/EAC2.css";

interface EBC2RecentGamesProps {
  recentGames: string[];
}

function EBC2RecentGames({ recentGames }: EBC2RecentGamesProps) {
  return (
    <div className="eac2Container">
      <div className="ebc2RecentGamesContainer">
        <div className="row w-100 h-100">
          {recentGames.map((gameSRC, index) => {
            return (
              <div className="col w-100 h-100">
                <div className="ebc2RecentGamesWrapper">
                  <img
                    key={index}
                    className="ebc2NewsImage"
                    src={gameSRC}
                  ></img>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default EBC2RecentGames;
