import MainPageSectionBlocks from "./MainPageSectionBlocks";
import MainPageDescriptionBlock from "./MainPageDescriptionBlock";
import InterfaceExampleBlock from "./InterfaceExampleBlock";
import "../../designs/MainPage/MainPage.css";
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
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=8nivV33IZkS3u2tsyZ7RJJnJfHSy3UJMmvc-aAwX4hFUOEM5WjNES0NCT1ZNNFNRVElLWUNQV1Y2Ti4u";

  return (
    <div className="mainPageMobileScalingFix">
      <div className="container">
        <div className="row">
          <MainPageSectionBlocks bIsHeading={true}>
            {" "}
            UI & UX Project: Design Demonstration Website
          </MainPageSectionBlocks>
        </div>
        <div className="row">
          <MainPageDescriptionBlock buttonLink={questionnaireLink}>
            Welcome to a study focused around how the application of different
            User Interface Design Philosophies can effect the User Experience.
            This website is paired with a questionnaire that will require you to
            go back and forth between the resources.
            <br />
            <br />
            The questionnaire for this website is expected to take around 30
            minutes, and should speed up as its format will become more familiar
            the further you progress into the form.
            <br />
            <br />
            This demonstration website will function better on wide-screen
            devices (Tablets, PCs and Laptops)due to the comparitive nature of
            the questionnaire. However, for mobile devies has been zoomed out to
            better fit the interfaces on screen.
            <br />
            <br />
            For the purposes of providing more effective data, many text-based
            elements have been removed from the following interface examples.
            These will appear as [...] / "Placeholder" across the interfaces,
            doing this will allow for your interpretations of the intreface to
            be more centered around design.
            <br />
            <br />
            Thank you for your time!
          </MainPageDescriptionBlock>
        </div>
        <div className="row mt-5 mb-4">
          <MainPageSectionBlocks bIsHeading={true}>
            {" "}
            Interface Examples A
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
            Interface Examples B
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
            Interface Examples C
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
    </div>
  );
}

export default MainPage;
