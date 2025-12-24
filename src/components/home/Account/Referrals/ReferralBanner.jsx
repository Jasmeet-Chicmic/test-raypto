import React from "react";
import {StyleReferralBanner} from "./styles";

const ReferralBanner = () => {
 return (
  <StyleReferralBanner>
   <div className="banner-title">Refer Friends And Get Rewarded</div>
   <div className="content-section">
    <div>
     <div className="text">Total Wagered</div>
     <div className="value">$0.00</div>
    </div>
    <div>
     <div className="text">Total Commission</div>
     <div className="value" style={{color: "#7AC753"}}>
      $0.00
     </div>
    </div>
   </div>
   <button className="button" disabled="" style={{minWidth: "256px"}}>
    Nothing to Claim
   </button>
  </StyleReferralBanner>
 );
};

export default ReferralBanner;
