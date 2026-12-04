import React from "react";
import { ReactNode } from "react";
import "../../designs/Profile/ProfileInfoBoxes.css";
import InteractableGameCover from "../General/InteractableGameCover";

interface ProfileGameListCardProps {
  children: ReactNode;
}

function ProfileGameListCard({ children }: ProfileGameListCardProps) {
  return (
    <div className="profileGameListCard mt-5">
      <div className="row">
        {/*This is the box title, and then editing buttons eventually*/}
        <div className="col d-flex justify-content-center">
          <h1 className="profileTextSquashed mt-3">{children}</h1>
        </div>
      </div>
      <div className="row">
        {/*This will be the carousel content, e.g. the games that are a member of the list*/}
        <div className="col mb-4 d-flex justify-content-center">
          <InteractableGameCover
            gameName="GTA VI"
            gameCover="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvEqeezA61pyuC6WycDlXWxl3dpw3Z4RCA95nUoLXqQA&s"
            bLogState={true}
            logDate={new Date(2026, 11, 25)}
          ></InteractableGameCover>
        </div>
        <div className="col mb-4 d-flex justify-content-center">
          <InteractableGameCover
            gameName="The Legend of Zelda: Ocarina of Time Remake"
            gameCover="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT06ap3AKli4-0UBwzSx20aq7aVMgr92EI3VnWFruM30FtA2dMwu00hdS5m&s=10"
            bLogState={false}
            logDate={new Date(2026, 11, 25)}
          ></InteractableGameCover>
        </div>
        <div className="col mb-4 d-flex justify-content-center">
          <InteractableGameCover
            gameName="Fortnite"
            gameCover="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT342uOELfF57Nz_KjjulvuqPSExfjZyRyg5e1lRUntVQ&s=10"
            bLogState={true}
            logDate={new Date(2018, 5, 5)}
          ></InteractableGameCover>
        </div>
      </div>
    </div>
  );
}

export default ProfileGameListCard;
