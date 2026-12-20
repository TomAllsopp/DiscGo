import EAC1ListSection from "./EAC1ListSection";
import EAC1ProfileSection from "./EAC1ProfileSection";
import EAC1RankingSection from "./EAC1RankingSection";
import SkeuomorphicFloatingMenu from "../PhilosophySkeuomorphic/SkeuomorphicFloatingMenu";

interface EAC1Props {
  showLog: boolean;
}

function InterfaceEAC1({ showLog = true }: EAC1Props) {
  return (
    <div className="eac1Container d-flex flex-column">
      <EAC1ProfileSection />
      <EAC1RankingSection
        cartridgeDefault="#3C3C3C"
        goldRankColor="#E99D29"
        goldRankSRC="https://images.launchbox-app.com/6729485f-ae47-4915-8dd7-2b1584050d4b.jpg"
        silverRankColour="#A2DCED"
        silverRankSRC="https://images.launchbox-app.com//0227f584-b669-4e52-ab97-27faa4c917ca.jpg"
        bronzeRankColor="#E0863A"
        bronzeRankSRC="https://gamesdb-images.launchbox-app.com/r2_9419f74b-19f9-4d00-9d2d-1ffa650c893f.jpg"
      />
      <EAC1ListSection
        gameSRC1="https://images.launchbox-app.com//9b258546-d005-4ff5-b707-f744f5dbb1e4.png"
        gameSRC2="https://gamesdb-images.launchbox-app.com/r2_7953486f-0f87-4b0c-a18a-23f5559c8fca.png"
        gameSRC3="https://images.launchbox-app.com//424d93a8-c8d3-479a-8f8c-6cb32d932b84.png"
        endPaddingSize={0}
      >
        {" "}
        . . .{" "}
      </EAC1ListSection>
      <EAC1ListSection
        gameSRC1="https://gamesdb-images.launchbox-app.com/r2_b8c19e71-78ce-4a9a-8afe-232dc9300fe5.png"
        gameSRC2="https://gamesdb-images.launchbox-app.com/r2_7953486f-0f87-4b0c-a18a-23f5559c8fca.png"
        gameSRC3="https://images.launchbox-app.com//424d93a8-c8d3-479a-8f8c-6cb32d932b84.png"
        endPaddingSize={30}
      >
        . . .
      </EAC1ListSection>
      {showLog && <SkeuomorphicFloatingMenu />}
    </div>
  );
}

export default InterfaceEAC1;
