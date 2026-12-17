import "../EAC1/EAC1.css";

interface EBC1RecentGamesProps {
  recentGames: string[];
}

function EBC1RecentGames({ recentGames }: EBC1RecentGamesProps) {
  return (
    <div className="eac1Container">
      <div className="ebc1RecentGamesContainer">
        <div className="row w-100 h-100">
          {recentGames.map((gameSRC, index) => {
            return (
              <div className="col w-100 h-100">
                <div className="ebc1RecentGamesWrapper">
                  <img
                    key={index}
                    className="ebc1NewsImage"
                    src={recentGames[index]}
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

export default EBC1RecentGames;
