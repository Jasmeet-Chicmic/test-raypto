import React from "react";
import PropTypes from "prop-types";
import {
 StyledPaymentMethodStrip,
 PaymentTitle,
 PaymentIcons,
 IconWrapper,
 Divider,
} from "./styles";
import IMAGES from "../../../assets/images.js";
const dummyPaymentMethods = [
 {
  img: IMAGES.TRX,
  img2: IMAGES.TRX_ACTIVE,
  isActive: false,
 },
 {
  img: IMAGES.XRP,
  img2: IMAGES.XRP_ACTIVE,
  isActive: false,
 },
 {
  img: IMAGES.SOL,
  img2: IMAGES.SOL_ACTIVE,
  isActive: false,
 },
 {
  img: IMAGES.DOGE,
  img2: IMAGES.DOGE_ACTIVE,
  isActive: false,
 },
 {
  img: IMAGES.USDT,
  img2: IMAGES.USDT_ACTIVE,
  isActive: false,
 },
 {
  img: IMAGES.LTC,
  img2: IMAGES.LTC_ACTIVE,
  isActive: false,
 },
 {
  img: IMAGES.ETH,
  img2: IMAGES.ETH_ACTIVE,
  isActive: false,
 },
 {
  img: IMAGES.BCH,
  img2: IMAGES.BCH_ACTIVE,
  isActive: false,
 },
];

const PaymentMethodStrip = ({
 title,
 highlight,
 methods = dummyPaymentMethods,
}) => {
 const displayTitle = title || "Deposit with";
 const displayHighlight = highlight || "your preferred payment method";

 return (
  <StyledPaymentMethodStrip className="payment-methods">
   <PaymentTitle>
    {displayTitle} <span>{displayHighlight}</span>
   </PaymentTitle>

   <Divider className="separator" />

   <PaymentIcons className="payment-icons">
    {methods.map((method, index) => (
     <IconWrapper
      key={`${method.img}-${index}`}
      className={method.isActive ? "payment-icon active" : "payment-icon"}
     >
      <div className="coin-icon">
       <img
        loading="lazy"
        src={method.img}
        width={60}
        height={60}
        alt="payment method"
       />
       {method.img2 && (
        <img
         loading="lazy"
         src={method.img2}
         alt="payment method"
         className="active-img"
        />
       )}
      </div>
     </IconWrapper>
    ))}
   </PaymentIcons>
  </StyledPaymentMethodStrip>
 );
};

PaymentMethodStrip.propTypes = {
 title: PropTypes.string,
 highlight: PropTypes.string,
 methods: PropTypes.arrayOf(
  PropTypes.shape({
   img: PropTypes.string.isRequired,
   isActive: PropTypes.bool,
  })
 ),
};

export default PaymentMethodStrip;
