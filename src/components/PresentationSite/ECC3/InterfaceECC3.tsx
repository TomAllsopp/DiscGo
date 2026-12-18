import InterfaceEAC3 from "../EAC3/InterfaceEAC3";
import ECC3LogPage from "./ECC3LogPage";

function InterfaceECC3() {
  let gameToLogSRC =
    "https://images.launchbox-app.com//cbc4468b-8f2f-4ff5-b094-c5f797bf39cb.jpg";
  let customGameName = "Doom";
  let customGameScore = 9;
  let customGameReview =
    "This was very fun! I can't wait for the sequel, I hope it's right around the corner.";
  let customGameColour = "#cf3131";

  return (
    <div className="ecc3BlurredInterfaceWrapper">
      <InterfaceEAC3 showLog={false} />
      <div className="ecc3MidLayerBlur" />
      <div className="ecc3PopUpBox">
        <div className="eac3Container">
          <ECC3LogPage
            logGameSRC={gameToLogSRC}
            gameName={customGameName}
            gameScore={customGameScore}
            gameReview={customGameReview}
            gameDetailColour={customGameColour}
          />
        </div>
      </div>
    </div>
  );
}

export default InterfaceECC3;
