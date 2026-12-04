import { useState } from "react";
import ProfileInfoSection from "./components/Profile/ProfileInfoSection";
import ProfileGameListCard from "./components/Profile/ProfileGameListCard";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="row">
        {/*Start of the profile page is the name and profile pic*/}
        <ProfileInfoSection></ProfileInfoSection>
      </div>
      <div className="row mt-5">
        {/*This is where the profile top ranked games will be.*/}
      </div>
      <div className="row">
        <ProfileGameListCard> Activity </ProfileGameListCard>
      </div>
      <div className="row">
        {/*Next part of the profile is to have some list blocks, e.g. Activity, Ranking*/}
        <ProfileGameListCard> 2026</ProfileGameListCard>
      </div>
      <div className="row">
        {/*Next part of the profile is to have some list blocks, e.g. Activity, Ranking*/}
        <ProfileGameListCard> Indie </ProfileGameListCard>
      </div>
    </div>
  );
}

export default App;
