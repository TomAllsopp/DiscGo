import React from "react";
import CartridgeRectangle from "../PhilosophySkeuomorphic/CartridgeRectangle";
import "./EAC1.css";

function EAC1ProfileSection() {
  return (
    <div className="eac1Container p-0 mt-5">
      <div className="row gap-1 align-items-stretch">
        <div className="col d-flex flex-column">
          {/*This is where the profile picture will be*/}
          <div className="row flex-grow-1 m-0 eac1ImageWrapper">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4-LM_vA1AuXyXoL6VtYip98M_QaZFRbHqeGu8-bWJlA&s=10"
              className="eac1ProfilePicture w-100 h-100 p-0"
            ></img>
          </div>
          <div className="row m-0">
            <div className="col p-0">
              <CartridgeRectangle
                tilingAmount={5}
                cartridgeDefault="#3E3E3E"
                cartridgeRarity="#E99D29"
                cartridgeHeight={20}
              ></CartridgeRectangle>
            </div>
          </div>
        </div>
        <div className="col d-flex flex-column gap-3">
          {/*This is where the profile name and bio will be*/}
          <div className="row m-0">
            {/*This is the profile name*/}
            <div className="skeuomorphProfileTextContainer w-100">
              <h4 className="m-0">MarioFan02</h4>
            </div>
          </div>
          <div className="row m-0 flex-grow-1">
            {/*This is the profile bio*/}
            <div className="skeuomorphProfileTextContainer w-100">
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

export default EAC1ProfileSection;
