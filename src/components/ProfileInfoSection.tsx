import React from "react";
import ProfileTextBox from "./ProfileTextBox";
import ProfileInfoPicture from "./ProfileInfoPicture";
import "../designs/ProfileInfoSection.css"

function ProfileInfoSection() {
  return (
    <div className="profileInfoSection">
      <div className="container">
        {/*Column 1: Profile Pic & Edit Profile*/}
        <div className="row">
          <div className="col d-flex">
            <ProfileInfoPicture 
            placeholderSRC="https://th.bing.com/th/id/OIP.W2UR_0qHkPDFl6DlyELO8gHaKD?w=200&h=272&c=7&r=0&o=7&pid=1.7&rm=3">
              
            </ProfileInfoPicture>
          </div>
          {/*Column 1: Profile Pic & Edit Profile*/}
          <div className="spacer col-3 d-flex">
          </div>
            {/*Column 3: TextBox (Name) - Spacer - TextBox (Bio) */}
          <div className="col d-flex flex-column gap-4">
            <ProfileTextBox bIsTextBoxTitle={true}> MarioFan02 </ProfileTextBox>
            <ProfileTextBox bIsTextBoxTitle={false}>
              {" "}
              I Love Games!, I Love Games!, I Love Games!, I Love Games!, I Love
              Games!, I Love Games!, I Love Games!, I Love Games!, I Love Games!,
              I Love Games!, I Love Games!, I Love Games!, I Love Games!, I Love
              Games!{" "}
            </ProfileTextBox>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileInfoSection;
