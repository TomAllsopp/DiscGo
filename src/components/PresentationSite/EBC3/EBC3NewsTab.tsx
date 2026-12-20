import "../EAC3/EAC3.css";

interface EBC3NewsTabProps {
  newsThumbnail1: string;
  newsText1: string;
  newsPublisher1: string;
  newsThumbnail2: string;
  newsText2: string;
  newsPublisher2: string;
}

function EBC3NewsTab({
  newsThumbnail1,
  newsText1,
  newsPublisher1,
  newsThumbnail2,
  newsText2,
  newsPublisher2,
}: EBC3NewsTabProps) {
  return (
    <div className="eac3Container">
      <div className="ebc3NewsContainer">
        <div className="row mt-2">
          <div className="ebc3NewsBoxText">. . .</div>
        </div>
        <div className="row ebc3NewsWrapper">
          <div className="col-5">
            {/*This is where News thumbnail 1 will be*/}
            <div className="ebc3ImageWrapper">
              <img src={newsThumbnail1} className="ebc3NewsImage"></img>
            </div>
          </div>
          <div className="col-7">
            {/*This is where News text 1 will be*/}
            <div className="ebc3NewsTextBox">
              <div className="mb-2">{newsText1}</div>
              <div>{`-${newsPublisher1}`}</div>
            </div>
          </div>
        </div>
        <div className="row ebc3NewsWrapper">
          <div className="col-5">
            {" "}
            {/*This is where News thumbnail 2 will be*/}
            <div className="ebc3ImageWrapper">
              <img src={newsThumbnail2} className="ebc3NewsImage"></img>
            </div>
          </div>
          <div className="col-7">
            {/*This is where News text 2 will be*/}
            <div className="ebc3NewsTextBox">
              <div>{newsText2}</div>
              <div>{`-${newsPublisher2}`}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EBC3NewsTab;
