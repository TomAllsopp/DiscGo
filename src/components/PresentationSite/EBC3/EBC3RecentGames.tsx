import "../EAC3/EAC3.css";

interface EBC3RecentGamesProps {
  recentGames: string[];
}

function EBC3RecentGames({ recentGames }: EBC3RecentGamesProps) {
  return <div>{recentGames}</div>;
}

export default EBC3RecentGames;
