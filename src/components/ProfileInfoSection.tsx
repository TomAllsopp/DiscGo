import React from "react";
import ProfileTextBox from "./ProfileTextBox";

function ProfileInfoSection() {
  return (
    <div className="container d-flex text-center mt-3" style={{ height: 750 }}>
      {/*Column 1: Profile Pic & Edit Profile*/}
      <div className="row">
        <div className="col-5 d-flex flex-column">
          <ProfileTextBox bIsTextBoxTitle={false}>
            {" "}
            This is a profile photo{" "}
          </ProfileTextBox>
        </div>
        {/*Column 2: Spacer*/}
        <div className="col-1"> </div>
        {/*Column 3: TextBox (Name) - Spacer - TextBox (Bio) */}
        <div className="col-4 d-flex flex-column gap-4">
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
  );
}

export default ProfileInfoSection;
