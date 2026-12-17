import "../EAC3/EAC3.css";

interface EBC3RecentGamesProps {
  recentGames: string[];
}

function EBC3RecentGames({ recentGames }: EBC3RecentGamesProps) {
  return (
    <div className="eac3Container">
      <div className="ebc3RecentGamesContainer">
        <div className="row w-100 h-100">
          {recentGames.map((gameSRC, index) => {
            return (
              <div className="col w-100 h-100">
                <div className="ebc3RecentGamesWrapper">
                  <img
                    key={index}
                    className="ebc3NewsImage"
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

export default EBC3RecentGames;
