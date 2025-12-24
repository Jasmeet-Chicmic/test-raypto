import React, {useEffect, useState, useMemo} from "react";
import {Link, useLocation} from "react-router-dom";

import {ReactComponent as USER_COLORED} from "../../../../../assets/images/Frame (44).svg?react";
import {ReactComponent as FLOW} from "../../../../../assets/images/Frame (49).svg?react";
import {ReactComponent as BUGER} from "../../../../../assets/images/Frame (50).svg?react";
import {ReactComponent as GEAR} from "../../../../../assets/images/Frame (51).svg?react";
import {ReactComponent as OUT} from "../../../../../assets/images/Frame (52).svg?react";
import {ReactComponent as MONEY} from "../../../../../assets/images/Frame (53).svg?react";
import {StyleAccountNavigation} from "./styles";
import {useAppDispatch} from "../../../../../store/hooks";
import {setLoggedIn} from "../../../../../store/slices/uiSlice";

const AccountNavigation = () => {
 const links = useMemo(
  () => [
   {
    to: "/account/profile",
    icon: USER_COLORED,
    label: "Profile",
   },
   {
    to: "/account/balances",
    icon: MONEY,
    label: "Balances",
   },
   {
    to: "/account/referrals/codes",
    icon: FLOW,
    label: "Referrals",
   },
   {
    to: "/account/deposits/ALL",
    icon: BUGER,
    label: "Deposits",
   },
   {
    to: "/account/withdrawals/ALL",
    icon: BUGER,
    label: "Withdrawals",
   },
   {
    to: "/account/settings",
    icon: GEAR,
    label: "Settings",
   },
   //  {
   //   to: "/",
   //   icon: OUT,
   //   label: t("account.navigation.logout"),
   //  },
  ],
  []
 );
 const [selectedOption, setSelectedOption] = useState(links[0].to);
 const dispatch = useAppDispatch();

 const location = useLocation();

 // Change the selected location also if I change it from Account Dropdown
 useEffect(() => {
  if (location.pathname.includes("/account")) {
   setSelectedOption(location.pathname);
  }
 }, [location]);

 return (
  <>
   <div className="w-full bg-[linear-gradient(90deg,rgba(87,142,74,0.15)_0%,rgba(123,130,122,0.15)_100%)] rounded-[6px] p-4 border border-[#355421] shadow-glass lg:max-w-[300px]">
    <StyleAccountNavigation>
     {links.map((button, index) => (
      <Link
       to={button.to}
       key={index}
       onClick={() => {
        setSelectedOption(button.to);
        // if (button.label === "Log Out"){ dispatch(setLoggedIn(false));}
       }}
       className="w-full"
      >
       <div
        className={`nav-link w-full ${
         button.to === selectedOption ? "active-link" : ""
        }`}
       >
        <div style={{display: "flex"}}>
         <button.icon
          className={`nav-icon ${
           button.to === selectedOption ? "active-icon" : ""
          }`}
         />
         <span
          className={`nav-text ${button.to === selectedOption ? "active" : ""}`}
         >
          {button.label}
         </span>
        </div>
       </div>
      </Link>
     ))}
    </StyleAccountNavigation>
   </div>
  </>
 );
};

export default AccountNavigation;
