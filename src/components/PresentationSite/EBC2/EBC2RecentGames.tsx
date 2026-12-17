import "../EAC2/EAC2.css";

interface EBC2RecentGamesProps {
  recentGames: string[];
}

function EBC2RecentGames({ recentGames }: EBC2RecentGamesProps) {
  return <div>{recentGames}</div>;
}

export default EBC2RecentGames;
