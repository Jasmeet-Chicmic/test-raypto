import React from "react";

//assets
import {ReactComponent as MONEY} from "../../../../assets/images/Frame (53).svg?react";
import AccountPageTitle from "../Common/AccountPageTitle";
import {StyleProfile} from "../Profile/styles";
import CurrencyBalanceList from "./CurrencyBalanceList";

const BalancesPage = () => {
 return (
  <StyleProfile>
   <AccountPageTitle icon={MONEY} title="Balances" />

   <div className="section-container">
    <div className="title-container">
     <h3 className="section-title" style={{margin: "0"}}>
      Balances
     </h3>
    </div>

    <CurrencyBalanceList />
   </div>
  </StyleProfile>
 );
};

export default BalancesPage;
