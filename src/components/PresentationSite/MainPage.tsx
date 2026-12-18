import MainPageSectionBlocks from "./MainPageSectionBlocks";
import MainPageDescriptionBlock from "./MainPageDescriptionBlock";
import InterfaceExampleBlock from "./InterfaceExampleBlock";
//
import InterfaceEAC1 from "./EAC1/InterfaceEAC1";
import InterfaceEAC2 from "./EAC2/InterfaceEAC2";
import InterfaceEAC3 from "./EAC3/InterfaceEAC3";
import InterfaceEBC1 from "./EBC1/InterfaceEBC1";
import InterfaceEBC2 from "./EBC2/InterfaceEBC2";
import InterfaceEBC3 from "./EBC3/InterfaceEBC3";
import InterfaceECC1 from "./ECC1/InterfaceECC1";
import InterfaceECC2 from "./ECC2/InterfaceECC2";
import InterfaceECC3 from "./ECC3/InterfaceECC3";

function MainPage() {
  let questionnaireLink =
    "https://forms.cloud.microsoft/Pages/DesignPageV2.aspx?origin=NeoPortalPage&subpage=design&id=8nivV33IZkS3u2tsyZ7RJJnJfHSy3UJMmvc-aAwX4hFUOEM5WjNES0NCT1ZNNFNRVElLWUNQV1Y2Ti4u";

  return (
    <div className="container">
      <div className="row">
        <MainPageSectionBlocks bIsHeading={true}>
          {" "}
          UI & UX Project: Paired Artefact Presentation Website
        </MainPageSectionBlocks>
      </div>
      <div className="row">
        <MainPageDescriptionBlock buttonLink={questionnaireLink}>
          {" "}
          Welcome to a website created for a Masters Degree, to showcase
          different User Interface Design Philosophise. Paired with this website
          is a survey of which various questions will be asked ab out your
          interpretations and opinions of the following interface examples.
          Thank you for taking the time to engage with study!{" "}
        </MainPageDescriptionBlock>
      </div>
      <div className="row mt-5 mb-4">
        <MainPageSectionBlocks bIsHeading={true}>
          {" "}
          Interface Example A
        </MainPageSectionBlocks>
      </div>
      <div className="row">
        {/*This row will be used for the Examples A Interfaces, which are a showcase of the profile page*/}
        <div className="col">
          <InterfaceExampleBlock exampleInterfaceClass={InterfaceEAC1}>
            {" "}
            Category A
          </InterfaceExampleBlock>
        </div>
        <div className="col">
          <InterfaceExampleBlock exampleInterfaceClass={InterfaceEAC2}>
            Category B
          </InterfaceExampleBlock>
        </div>
        <div className="col">
          <InterfaceExampleBlock exampleInterfaceClass={InterfaceEAC3}>
            Category C
          </InterfaceExampleBlock>
        </div>
      </div>
      <div className="row mt-5 mb-4">
        <MainPageSectionBlocks bIsHeading={true}>
          {" "}
          Interface Example B
        </MainPageSectionBlocks>
      </div>
      <div className="row">
        {/*This row will be used for the Examples B Interfaces, which are a showcase of the search page*/}
        <div className="col">
          <InterfaceExampleBlock exampleInterfaceClass={InterfaceEBC1}>
            Category A
          </InterfaceExampleBlock>
        </div>
        <div className="col">
          <InterfaceExampleBlock exampleInterfaceClass={InterfaceEBC2}>
            Category B
          </InterfaceExampleBlock>
        </div>
        <div className="col">
          <InterfaceExampleBlock exampleInterfaceClass={InterfaceEBC3}>
            Category C
          </InterfaceExampleBlock>
        </div>
      </div>
      <div className="row mt-5 mb-4">
        <MainPageSectionBlocks bIsHeading={true}>
          {" "}
          Interface Example C
        </MainPageSectionBlocks>
      </div>
      <div className="row">
        {/*This row will be used for the Examples A Interfaces, which are a showcase of 'logging' page'*/}
        <div className="col">
          <InterfaceExampleBlock exampleInterfaceClass={InterfaceECC1}>
            Category A
          </InterfaceExampleBlock>
        </div>
        <div className="col">
          <InterfaceExampleBlock exampleInterfaceClass={InterfaceECC2}>
            Category B
          </InterfaceExampleBlock>
        </div>
        <div className="col">
          <InterfaceExampleBlock exampleInterfaceClass={InterfaceECC3}>
            Category C
          </InterfaceExampleBlock>
        </div>
      </div>
      {/*Lazy spacer for the end of the site*/}
      <div className="row mb-5" />
      <div className="row mb-5" />
      <div className="row mb-5" />
    </div>
  );
}

export default MainPage;
