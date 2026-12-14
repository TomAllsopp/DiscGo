import React from "react";
import "./EAC2.css";

function EAC2ProfileSection() {
  return (
    <div className="eac2Container p-0 mt-5">
      <div className="row gap-1 align-items-stretch">
        <div className="col d-flex flex-column">
          {/*This is where the profile picture will be*/}
          <div className="eac2ProfilePictureWrapper">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4-LM_vA1AuXyXoL6VtYip98M_QaZFRbHqeGu8-bWJlA&s=10"
              className="eac2ProfilePicture w-100 h-100 p-0"
            ></img>
          </div>
        </div>
        <div className="col d-flex flex-column gap-3">
          {/*This is where the profile name and bio will be*/}
          <div className="row m-0">
            {/*This is the profile name*/}
            <div className="flatProfileTextContainer w-100">
              <h4 className="m-0">MarioFan02</h4>
            </div>
          </div>
          <div className="row m-0 flex-grow-1">
            {/*This is the profile bio*/}
            <div className="flatProfileTextContainer w-100">
              <p className="m-0">
                I Love Video Games! I Love Video Games! I Love Video Games! I
                Love Video Games!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EAC2ProfileSection;
