import React from "react";
import Button from "../../../Common/Buttons/Button";
import {
 StyleNotificationButton,
 StyledNotificationPanel,
 StyledNotificationCard,
} from "./StyledNotificationButton";
import {useAppDispatch, useAppSelector} from "../../../../store/hooks";
import {
 setOpenDropdown,
 openModalExclusively,
} from "../../../../store/slices/uiSlice";
import IMAGES from "../../../../assets/images";
import useIsMobile from "../../../../hooks/useIsMobile";

const notifications = [
 {
  id: 1,
  title: "Deposit Process Initiated",
  description: "Your deposit of $500.00 has been initiated.",
  daysAgo: "1 day ago",
  type: "deposit",
 },
 {
  id: 2,
  title: "Withdrawal Confirmed",
  description: "Your withdrawal of -$300.00 has been successfully processed.",
  daysAgo: "3 day ago",
  type: "withdrawal",
 },
 {
  id: 3,
  title: "Withdrawal Confirmed",
  description: "Your withdrawal of -$400.00 has been initiated.",
  daysAgo: "4 day ago",
  type: "withdrawal",
 },
 {
  id: 4,
  title: "Deposit Process Initiated",
  description: "Your deposit of $500.00 has been initiated.",
  daysAgo: "7 day ago",
  type: "deposit",
 },
 {
  id: 5,
  title: "Withdrawal Confirmed",
  description: "Your withdrawal of -$400.00 has been initiated.",
  daysAgo: "15 day ago",
  type: "withdrawal",
 },
];

const BellIcon = ({hasUnread = true}) => (
 <div className="bell-icon">
  <svg
   width="18"
   height="20"
   viewBox="0 0 20 22"
   fill="none"
   xmlns="http://www.w3.org/2000/svg"
  >
   <path
    d="M10 21c1.38 0 2.5-1.12 2.5-2.5h-5C7.5 19.88 8.62 21 10 21zM16 15.5V9c0-3.07-1.63-5.64-4.5-6.32V2a1.5 1.5 0 00-3 0v.68C5.63 3.36 4 5.92 4 9v6.5L2.5 17v1h15v-1L16 15.5z"
    fill="currentColor"
   />
  </svg>
  {hasUnread ? <span className="indicator" /> : null}
 </div>
);

const NotificationButton = ({
 dropdownPlacement = "top",
 outsideClick = true,
}) => {
 const dispatch = useAppDispatch();
 const isMobile = useIsMobile(1024);
 const {openDropdown, isSidebarOpen} = useAppSelector((state) => state.ui);

 const handleToggle = () => {
  if (openDropdown === "notifications") {
   dispatch(setOpenDropdown(""));
  } else {
   // Close all others and open notification dropdown atomically
   if (!isMobile) {
    dispatch(setOpenDropdown("notifications"));
   } else {
    dispatch(openModalExclusively("notification"));
   }
  }
 };

 return (
  <StyleNotificationButton className="notification-btnmain">
   {/* {isTabletScreen ? ( */}
   {/* <button className="icon-button" onClick={handleToggle} type="button"> */}
   {/* <BellIcon /> */}
   {/* <img loading="lazy" src={IMAGES.NotificationIcon} alt=""/> */}
   {/* </button> */}
   {/* ) : ( */}

   {/* )} */}

   <Button
    className={`notification-button ${isSidebarOpen ? "active" : ""}`}
    onClick={handleToggle}
   >
    <img
     loading="lazy"
     width={16}
     height={16}
     src={IMAGES.NotificationIcon}
     alt=""
    />
   </Button>

   {openDropdown === "notifications" ? (
    <>
     <div
      className="notifications-panel-out"
      onClick={() => outsideClick && dispatch(setOpenDropdown(""))}
      style={
       outsideClick
        ? {
           position: "fixed",
           inset: 0,
           background: "transparent",
           cursor: "pointer",
          }
        : {
           display: "none",
          }
      }
     />
     <StyledNotificationPanel
      className="notifications-panel"
      $placement={dropdownPlacement}
     >
      <header className="panel-header">
       <div className="title">
        {/* <BellIcon hasUnread /> */}
        <img
         loading="lazy"
         width={16}
         height={16}
         src={IMAGES.NotificationIcon}
         alt=""
        />
        <span>Notifications</span>
       </div>
       <div className="panel-actions">
        <button type="button new-notification !text-[#7AC753] btn-text">
         New
        </button>
        <button type="button text-[#97B588] btn-text">Mark all as read</button>
       </div>
      </header>
      <div className="notification-list">
       {notifications.map((item) => (
        <StyledNotificationCard key={item.id} $type={item.type}>
         <div className="card-header">
          <div>
           <img
            loading="lazy"
            width={22}
            height={22}
            src={IMAGES.WalletIcon3}
            alt=""
           />
          </div>
          <div className="flex gap-2 justify-center items-center">
           <div className="icon">
            <span />
           </div>
           <span className="time">{item.daysAgo}</span>
          </div>
         </div>
         <div className="card-content">
          <strong>{item.title}</strong>
          <p>{item.description}</p>
         </div>
        </StyledNotificationCard>
       ))}
      </div>
     </StyledNotificationPanel>
    </>
   ) : null}
  </StyleNotificationButton>
 );
};

export default NotificationButton;
