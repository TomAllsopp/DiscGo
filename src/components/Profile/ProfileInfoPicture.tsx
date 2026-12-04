import React from "react";
import "../../designs/Profile/ProfileInfoBoxes.css";

interface ProfileInfoPictureProps {
  placeholderSRC: string;
}

function ProfileInfoPicture({ placeholderSRC }: ProfileInfoPictureProps) {
  return (
    <div className="profilePictureBox">
      <div className="profilePicture w-100 h-100">
        <img
          src={placeholderSRC}
          alt="profilePic"
          className="w-100 h-100 object-fit-fill border rounded"
        ></img>
      </div>
    </div>
  );
}

export default ProfileInfoPicture;
