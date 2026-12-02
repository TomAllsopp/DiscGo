import React from "react";
import type { ReactNode } from "react";
import "../designs/ProfileTextBox.css";

interface ProfileTextBoxProps {
  children: ReactNode;
  bIsTextBoxTitle: boolean;
}

function ProfileTextBox({ children, bIsTextBoxTitle }: ProfileTextBoxProps) {
  //Format= [isTitleBox] : [isNotTitleBox]
  const TextType = bIsTextBoxTitle ? "h1" : "h5";
  const boxMinHeight = bIsTextBoxTitle ? "" : "max-content";
  const boxMaxHeight = bIsTextBoxTitle ? "120px" : "max-content";
  const boxMinWidth = bIsTextBoxTitle ? "300px" : "max-content";
  const boxMaxWidth = bIsTextBoxTitle ? "300px" : "max-content";

  return (
    <div className="profileTextBox">
      <div className="container text-center">
        {/*Title Text*/}
        <TextType
          className="TextBoxTitle"
          style={{
            //minHeight: boxMinHeight,
            maxHeight: boxMaxHeight,
            //minWidth: boxMinWidth,
            //maxWidth: boxMaxWidth,
          }}
        >
          {" "}
          {children}{" "}
        </TextType>
      </div>
    </div>
  );
}

export default ProfileTextBox;
