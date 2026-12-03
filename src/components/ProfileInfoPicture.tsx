import React from 'react'
import "../designs/ProfileInfoBoxes.css"

interface ProfileInfoPictureProps{
    placeholderSRC: string;
}

function ProfileInfoPicture({placeholderSRC}: ProfileInfoPictureProps) {
  return (
    <div className="profilePictureBox">
      <div className='profilePicture'>
        <img src={placeholderSRC} className="object-fit-fill border rounded"></img>
      </div>
    </div>
  )
}

export default ProfileInfoPicture
