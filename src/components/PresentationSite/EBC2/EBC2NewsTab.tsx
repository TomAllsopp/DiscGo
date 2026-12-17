import "../EAC2/EAC2.css";

interface EBC2NewsTabProps {
  newsThumbnail1: string;
  newsText1: string;
  newsThumbnail2: string;
  newsText2: string;
}

function EBC2NewsTab({
  newsThumbnail1,
  newsText1,
  newsThumbnail2,
  newsText2,
}: EBC2NewsTabProps) {
  return (
    <div className="eac1Container">
      <div className="container">{newsThumbnail1}</div>
      <div className="container">{newsText1}</div>
      <div className="container">{newsThumbnail2}</div>
      <div className="container">{newsText2}</div>
    </div>
  );
}

export default EBC2NewsTab;
