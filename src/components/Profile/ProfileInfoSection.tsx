import React from "react";
import ProfileTextBox from "./ProfileTextBox";
import ProfileInfoPicture from "./ProfileInfoPicture";
import "../../designs/Profile/ProfileInfoSection.css";

function ProfileInfoSection() {
  return (
    <div className="profileInfoSection">
      <div className="container">
        {/*Column 1: Profile Pic & Edit Profile*/}
        <div className="row">
          <div className="col d-flex">
            <ProfileInfoPicture placeholderSRC="https://media.istockphoto.com/id/2207008326/photo/a-man-in-a-relaxing-living-room-is-focused-on-playing-a-video-game-with-a-joystick-and.jpg?s=612x612&w=0&k=20&c=dKjyYY6-jcZDRTrGgx1EGqGRWgfE0rj82xaY5gwfaC4="></ProfileInfoPicture>
          </div>
          {/*Column 1: Profile Pic & Edit Profile*/}
          <div className="spacer col-3 d-flex"></div>
          {/*Column 3: TextBox (Name) - Spacer - TextBox (Bio) */}
          <div className="col d-flex flex-column gap-4">
            <ProfileTextBox bIsTextBoxTitle={true}> MarioFan02 </ProfileTextBox>
            <ProfileTextBox bIsTextBoxTitle={false}>
              {" "}
              I Love Games!, I Love Games!, I Love Games!, I Love Games!, I Love
              Games!, I Love Games!, I Love Games!, I Love Games!, I Love
              Games!, I Love Games!, I Love Games!, I Love Games!, I Love
              Games!, I Love Games!{" "}
            </ProfileTextBox>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileInfoSection;
