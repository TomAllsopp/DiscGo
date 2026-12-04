import React from "react";
import type { ReactNode } from "react";
import "../../designs/Profile/ProfileInfoBoxes.css";

interface ProfileTextBoxProps {
  children: ReactNode;
  bIsTextBoxTitle: boolean;
}

function ProfileTextBox({ children, bIsTextBoxTitle }: ProfileTextBoxProps) {
  //Format= [isTitleBox] : [isNotTitleBox]
  const TextType = bIsTextBoxTitle ? "h1" : "h5";
  //const boxMinHeight = bIsTextBoxTitle ? "" : "max-content";
  //const boxMaxHeight = bIsTextBoxTitle ? "120px" : "100%";
  //const boxMinWidth = bIsTextBoxTitle ? "300px" : "max-content";
  //const boxMaxWidth = bIsTextBoxTitle ? "300px" : "max-content";

  return (
    <div className="profileTextBox">
      <TextType
        className="TextBoxTitle"
        style={{
          flexGrow: bIsTextBoxTitle ? 0 : 1,
          aspectRatio: bIsTextBoxTitle ? 3 / 1 : 2 / 1,
        }}
      >
        {children}
      </TextType>
      {/*<button className="btn btn-primary" onClick={()=>console.log(bIsTextBoxTitle)}>Test</button>*/}
    </div>
  );
}

export default ProfileTextBox;
