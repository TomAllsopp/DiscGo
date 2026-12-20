import "../EAC1/EAC1.css";

interface EBC1NewsTabProps {
  newsThumbnail1: string;
  newsText1: string;
  newsPublisher1: string;
  newsThumbnail2: string;
  newsText2: string;
  newsPublisher2: string;
}

function EBC1NewsTab({
  newsThumbnail1,
  newsText1,
  newsPublisher1,
  newsThumbnail2,
  newsText2,
  newsPublisher2,
}: EBC1NewsTabProps) {
  return (
    <div className="eac1Container">
      <div className="ebc1NewsContainer">
        <div className="row">
          <div className="ebc1NewsBoxText">. . .</div>
        </div>
        <div className="row ebc1NewsWrapper">
          <div className="col-5">
            {/*This is where News thumbnail 1 will be*/}
            <div className="ebc1ImageWrapper">
              <img src={newsThumbnail1} className="ebc1NewsImage"></img>
            </div>
          </div>
          <div className="col-7">
            {/*This is where News text 1 will be*/}
            <div className="ebc1NewsTextBox">
              <div className="mb-2">{newsText1}</div>
              <div>{`-${newsPublisher1}`}</div>
            </div>
          </div>
        </div>
        <div className="row ebc1NewsWrapper">
          <div className="col-5">
            {" "}
            {/*This is where News thumbnail 2 will be*/}
            <div className="ebc1ImageWrapper">
              <img src={newsThumbnail2} className="ebc1NewsImage"></img>
            </div>
          </div>
          <div className="col-7">
            {/*This is where News text 2 will be*/}
            <div className="ebc1NewsTextBox">
              <div className="mb-2">{newsText2}</div>
              <div>{`-${newsPublisher2}`}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EBC1NewsTab;
