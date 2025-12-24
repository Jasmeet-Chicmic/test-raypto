import React from "react";
import {Link} from "react-router-dom";
import {StyledHoverableImgMainHome, StyledPlayingCount} from "./styles";
import IMAGES from "../../../assets/images";

const HoverableImgMainHome = ({
 src,
 alt,
 route = "",
 playingCount = 0,
 disabled = false,
 isMaintenance = false,
}) => {
 const content = (
  <>
   <div className="game-slider">
    <StyledHoverableImgMainHome>
     <div className={`game ${disabled || isMaintenance ? "grey-out" : ""}`}>
      <img
       loading="lazy"
       src={src}
       alt={alt}
       height={186}
       width={140}
       className="image-card"
      />

      {/* {isMaintenance && (
       <div className="maintenance-overlay">
        <img
         src={IMAGES.Settings}
         alt="Maintenance"
         className="maintenance-icon"
        />
        <span className="maintenance-text">Under Maintenance</span>
       </div>
      )} */}

      {disabled || (isMaintenance && <div className="disabled-overlay"></div>)}
     </div>
    </StyledHoverableImgMainHome>
    <StyledPlayingCount>
     <span className="status-indicator"></span>
     <span className="count-number">{playingCount}</span>
     <span className="playing-text">Playing</span>
    </StyledPlayingCount>
   </div>
  </>
 );

 if (route && route.trim() !== "" && !disabled && !isMaintenance) {
  return (
   <Link to={route} style={{textDecoration: "none", display: "block"}}>
    {content}
   </Link>
  );
 }

 return <div style={{cursor: "not-allowed"}}>{content}</div>;
};

export default HoverableImgMainHome;
