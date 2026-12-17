import "../EAC3/EAC3.css";

interface EBC3NewsTabProps {
  newsThumbnail1: string;
  newsText1: string;
  newsThumbnail2: string;
  newsText2: string;
}

function EBC3NewsTab({
  newsThumbnail1,
  newsText1,
  newsThumbnail2,
  newsText2,
}: EBC3NewsTabProps) {
  return (
    <div className="eac1Container">
      <div className="container">{newsThumbnail1}</div>
      <div className="container">{newsText1}</div>
      <div className="container">{newsThumbnail2}</div>
      <div className="container">{newsText2}</div>
    </div>
  );
}

export default EBC3NewsTab;
