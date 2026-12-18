import InterfaceEAC2 from "../EAC2/InterfaceEAC2";
import ECC2LogPage from "./ECC2LogPage";
import "../EAC2/EAC2.css";

function InterfaceECC2() {
  let gameToLogSRC =
    "https://images.launchbox-app.com//cbc4468b-8f2f-4ff5-b094-c5f797bf39cb.jpg";
  let customGameName = "Doom";
  let customGameScore = 9;
  let customGameReview =
    "This was very fun! I can't wait for the sequel, I hope it's right around the corner.";
  let customGameColour = "#cf3131";

  return (
    <div className="ecc2BlurredInterfaceWrapper">
      <InterfaceEAC2 showLog={false} />
      <div className="ecc2MidLayerBlur" />
      <div className="ecc2PopUpBox">
        <div className="eac2Container">
          <ECC2LogPage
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

export default InterfaceECC2;
