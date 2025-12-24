import React from "react";
import styled from "styled-components";

//assets
import LOGO from "../../../assets/LOGO/full-logo.webp";
import IMAGES from "../../../assets/images";

const FooterWrapper = styled.footer`
 display: flex;
 justify-content: center;
 max-width: 100%;
 bottom: 0;
 padding-inline: 20px;
 // background: #141622;

 .logo {
  margin-bottom: 20px;
  width: 100%;
  max-width: 200px;
 }

 .footer-container {
  display: flex;
  -webkit-box-pack: justify;
  justify-content: space-between;
  padding: 3.438rem 1.875rem;
  font-size: 14px;
  max-width: 1020px;
  width: 100%;
  margin: 0px auto;

  @media (max-width: 800px) {
   flex-wrap: wrap;
   padding: 1rem 2rem;
  }
 }

 .footer-column {
  display: flex;
  flex-direction: column;
  width: 100%;

  @media (min-width: 374px) {
   width: 50%;
  }

  @media (min-width: 440px) {
   width: auto;
  }

  @media (max-width: 800px) {
   margin-bottom: 30px;

   &:first-of-type {
    width: 100%;
    margin: 20px 0px 0px;
    order: 100;
   }
  }
 }
`;

const StyledP = styled.p`
 color: rgb(255, 255, 255);
 font-weight: 800;
 font-size: 12px;
 text-transform: uppercase;
 margin-bottom: 20px;
`;

const StyledLink = styled.a`
 margin-bottom: 10px;
 font-weight: 500;
 cursor: pointer;
 color: rgb(177, 182, 198);

 &:hover {
  color: rgb(255, 176, 24);
  text-decoration: underline;
 }
`;

const StyledCopyrightText = styled.p`
 color: #b1b6c6;
 max-width: 310px;
 font-size: 10px;
 font-style: normal;
 font-weight: 400;
 line-height: 12px;
 margin-bottom: 16px;
`;

const PageFooter = () => {
 return (
  <FooterWrapper className="footer-main">
   <div className="footer-container">
    <div className="footer-logo text-center flex justify-center items-center">
     <img
      loading="lazy"
      src={IMAGES.FooterLogo}
      alt="footer-logo"
      height={41}
      width={200}
      className="logo"
     />
    </div>
    <div className="footer-menu">
     <StyledLink href="#">ABOUT US</StyledLink>
     <StyledLink href="#">PRIVACY POLICY</StyledLink>
     <StyledLink href="#">RESPONSIBLE GAMING</StyledLink>
     <StyledLink href="#">TERMS & CONDITIONS</StyledLink>
    </div>
    <div className="footer-seperator my-4"></div>
    <div className="footer-terms text-center text-greentext leading-2">
     <p>
      This site and the brand Raypto is operated by Raypto Entertainment Ltd.
      Raypto.com is committed to responsible gaming and employs industry-leading
      security measures to protect your data. We are licensed and regulated to
      provide a safe and fair gaming environment. For more information, please
      visit raypto.com.
     </p>
     <p>
      <span className="text-red-600">Gambling can be addictive, </span>please
      play responsibly.
     </p>
    </div>
   </div>
  </FooterWrapper>
 );
};

export default PageFooter;
