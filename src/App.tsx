import { useState } from "react";
import ProfileInfoSection from "./components/ProfileInfoSection";
import "./App.css";

function App() {
  return (
      <div className="container">
    <div className="row">
      {/*Start of the profile page is the name and profile pic*/}
      <ProfileInfoSection></ProfileInfoSection>
    </div>
    <div className="row">
      {/*Spacer*/}
      <img src="https://placehold.co/10x10" className="mt-5"style={{
      height: 100,
      flexGrow: 1
      }}></img>
    </div>
    <div className="row">
      {/*This is where the profile top ranked games will be.*/}
    </div>
    <div className="row">
      {/*Next part of the profile is to have some list blocks, e.g. Activity, Ranking*/}
    </div>
    <div className="row">
      {/*Next part of the profile is to have some list blocks, e.g. Activity, Ranking*/}
    </div>
    <div className="row">
      {/*Next part of the profile is to have some list blocks, e.g. Activity, Ranking*/}
    </div>
  </div>
  );
}

export default App;
