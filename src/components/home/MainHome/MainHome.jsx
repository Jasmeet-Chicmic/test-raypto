import React from "react";

//components

import CasinoSection from "../../Common/CasinoSection/CasinoSection";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import {ROUTES} from "../../../constants/routes";
import IMAGES from "../../../assets/images";
import PaymentMethodStrip from "../../Common/PaymentMethodStrip/PaymentMethodStrip";
import CasinoPageLayout from "../../Pages/Casino/CasinoPageLayout";
import LazyRender from "../../Common/LazyRender/LazyRender";
import {GAME_TYPES} from "../../../constants/constants";

const MainHome = ({update}) => {
 const steps = [
  {
   number: "01",
   text: "Register Account",
  },
  {
   number: "02",
   text: "Make a Deposit and Play",
  },
  {
   number: "03",
   text: "Receive Rewards",
  },
 ];

 return (
  <>
   {/* <div className="space-page-left"></div>   */}
   <div>
    <div>
     {/* Homepage main image area */}

     {/* <StepsSection
          hasMarginBottom={true}
          steps={steps}
          className="@xl:block hidden"
        /> */}

     {/* image area frame main */}

     <LiveWinsSection title="Live wins" hasFilters={true} />

     {/* casino view - Recently Played renders immediately for good FCP */}
     <CasinoSection
      title="Recently Played"
      showRecommended={false}
      showArrows={false}
      casinoGames={[
       {
        src: IMAGES.MinesCover,
        route: ROUTES.MINES,
        gameType: GAME_TYPES.MINES,
        playingCount: 100,
       },
       {
        src: IMAGES.KenoCover,
        route: ROUTES.KENO,
        gameType: GAME_TYPES.KENO,
        playingCount: 10,
       },
       {
        src: IMAGES.DiceCover,
        route: ROUTES.DICE,
        gameType: GAME_TYPES.DICE,
        playingCount: 89,
       },
       {
        src: IMAGES.LimboCover,
        route: ROUTES.LIMBO,
        gameType: GAME_TYPES.LIMBO,
        playingCount: 15,
       },
       {
        src: IMAGES.TowerCover,
        route: ROUTES.TOWER,
        gameType: GAME_TYPES.DRAGON_TOWER,
        playingCount: 64,
       },
      ]}
     />

     {/* Below-the-fold sections - lazy rendered for better FCP */}
     <LazyRender minHeight="300px">
      <CasinoSection showRecommended={false} showArrows={true} />
     </LazyRender>

     <LazyRender minHeight="300px">
      <CasinoSection
       title="Favourites Games"
       showRecommended={false}
       showArrows={true}
      />
     </LazyRender>

     <LazyRender minHeight="100px">
      <PaymentMethodStrip />
     </LazyRender>

     {/* Crypto view */}

     {/* <CryptoSection /> */}

     {/* Bonus */}

     {/* <BonusCardSection /> */}

     {/* Daily Bonuses */}

     {/* <BoxesSection /> */}

     {/* NFT LOOT BOXES */}
     {/* 
        <NTFSection
          title={t("home.nftLootboxes")}
          buttonText={t("home.viewAll")}
          buttonLink="/nft/lootboxes/play"
        /> */}

     {/* table view */}
    </div>
   </div>
  </>
 );
};

export default MainHome;
