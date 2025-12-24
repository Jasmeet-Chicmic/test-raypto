import React from "react";
import {StyledUserContainer} from "./styles";
import {useAppKitAccount} from "@reown/appkit/react";
import IMAGES from "../../../../assets/images";
import {truncateAddress} from "../../../../utils/formatters";
const UserContainer = () => {
 const {address} = useAppKitAccount();
 const fallbackAddress =
  address && address.length > 10 ? truncateAddress(address) : address;
 return (
  <StyledUserContainer>
   <div size="70" class="rank-logo">
    {/* <div className="profile-icon"> */}
    <img
     loading="lazy"
     src={IMAGES.profileIcon}
     alt="Profile"
     width={16}
     height={16}
    />
    {/* </div> */}
   </div>
   <div class="user-info-container">
    <div className="flex w-full items-center justify-between mb-2">
     <div class="user-name">{fallbackAddress}</div>
     <div class="rank-title flex gap-2 items-center">
      Bronze 1
      <div size="20" class="rank-small-logo">
       <img
        loading="lazy"
        src={IMAGES.bronzeIcon}
        alt="Bronze 1"
        scale="0.72"
       />
      </div>
     </div>
    </div>
    <div class="progress-bar"></div>
    <div class="level-container">
     <div class="level-section">
      <span class="rank-info">Unranked</span>
     </div>
     <div class="level-section">
      {/* <span class="rank-info">Next:</span> */}
      <span class="rank-info">$10,000</span>
     </div>
    </div>
   </div>
  </StyledUserContainer>
 );
};

export default UserContainer;
