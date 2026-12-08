import React, {
  type ComponentClass,
  type ComponentType,
  type ReactNode,
} from "react";
import MainPageSectionBlocks from "./MainPageSectionBlocks";
import "../../designs/MainPage/InterfaceExamples.css";

interface InterfaceExampleBlockProps {
  children: ReactNode;
  exampleInterfaceClass: ComponentType<any>;
}

function InterfaceExampleBlock({
  children,
  exampleInterfaceClass: SelectedInterfaceClass,
}: InterfaceExampleBlockProps) {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col">
          <div className="interfaceExampleContainer">
            <SelectedInterfaceClass></SelectedInterfaceClass>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col w-100">
          <MainPageSectionBlocks bIsHeading={false}>
            {" "}
            {children}
          </MainPageSectionBlocks>
        </div>
      </div>
    </div>
  );
}

export default InterfaceExampleBlock;
