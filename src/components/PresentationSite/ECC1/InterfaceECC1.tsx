import InterfaceEAC1 from "../EAC1/InterfaceEAC1";
import ECC1LogPage from "./ECC1LogPage";
import "../EAC1/EAC1.css";

function InterfaceECC1() {
  let gameToLogSRC =
    "https://images.launchbox-app.com//cbc4468b-8f2f-4ff5-b094-c5f797bf39cb.jpg";
  let customGameName = "Doom";
  let customGameScore = 9;
  let customGameReview =
    "This was very fun! I can't wait for the sequel, I hope it's right around the corner.";
  let customGameColour = "#cf3131";

  return (
    <div className="ecc1BlurredInterfaceWrapper">
      <InterfaceEAC1 showLog={false} />
      <div className="ecc1MidLayerBlur" />
      <div className="ecc1PopUpBox">
        <div className="eac1Container">
          <ECC1LogPage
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

export default InterfaceECC1;
