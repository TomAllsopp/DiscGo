import EAC3ProfileSection from "./EAC3ProfileSection";
import EAC3ListSection from "./EAC3ListSection";
import EAC3RankingSection from "./EAC3RankingSection";
import GlassFloatingMenu from "../PhilosophyGlass/GlassFloatingMenu";

interface EAC3Props {
  showLog?: boolean;
}

function InterfaceEAC3({ showLog = true }: EAC3Props) {
  return (
    <div className="eac3BackgroundImage">
      <div className="eac3Container d-flex flex-column">
        <EAC3ProfileSection />
        <EAC3RankingSection
          goldRankColor="#eda02c"
          goldRankSRC="https://images.launchbox-app.com/6729485f-ae47-4915-8dd7-2b1584050d4b.jpg"
          silverRankColour="#A2DCED"
          silverRankSRC="https://images.launchbox-app.com//0227f584-b669-4e52-ab97-27faa4c917ca.jpg"
          bronzeRankColor="#E0863A"
          bronzeRankSRC="https://gamesdb-images.launchbox-app.com/r2_9419f74b-19f9-4d00-9d2d-1ffa650c893f.jpg"
        />
        <EAC3ListSection
          gameSRC1="https://images.launchbox-app.com//0ba7f44f-739e-4aa1-b52a-c7423fff3d1f.jpg"
          gameSRC2="https://images.launchbox-app.com//0227f584-b669-4e52-ab97-27faa4c917ca.jpg"
          gameSRC3="https://gamesdb-images.launchbox-app.com/r2_6c31b410-8f7c-43c3-9b1a-1f26e1a46e5e.jpg"
          endPaddingSize={0}
        >
          {" "}
          Activity{" "}
        </EAC3ListSection>
        <EAC3ListSection
          gameSRC1="https://images.launchbox-app.com/6729485f-ae47-4915-8dd7-2b1584050d4b.jpg"
          gameSRC2="https://images.launchbox-app.com//0227f584-b669-4e52-ab97-27faa4c917ca.jpg"
          gameSRC3="https://gamesdb-images.launchbox-app.com/r2_9419f74b-19f9-4d00-9d2d-1ffa650c893f.jpg"
          endPaddingSize={30}
        >
          Ranking
        </EAC3ListSection>
        {showLog && <GlassFloatingMenu />}
      </div>
    </div>
  );
}

export default InterfaceEAC3;
