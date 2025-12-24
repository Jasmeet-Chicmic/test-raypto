import {BrowserRouter, Route, Routes, Outlet} from "react-router-dom";
import {lazy, Suspense, useEffect} from "react";

// Layout components (always needed - keep as regular imports)
import HomeAppBar from "./components/home/header/AppBar";
import ScrollToTop from "./components/Common/ScrollToTop";
import ProtectedRoute from "./components/Router/ProtectedRoute";
import AccountPageLayout from "./components/home/Account/AccountPageLayout";
import PageLayout from "./components/home/MainHome/PageLayout";
import {
 ContentLayout,
 SportsContentLayout,
} from "./components/home/MainHome/styles";
import NavBar from "./components/home/header/NavBar/NavBar";
import SideBar from "./components/home/header/SideBar";
import CasinoNavigationLayout from "./components/Pages/Casino/CasinoNavigationLayout";
import PageLoader from "./components/Common/PageLoader/PageLoader";
import NetworkStatusModal from "./components/Common/NetworkStatusModal/NetworkStatusModal";

// Providers and utilities
import {useAppDispatch, useAppSelector} from "./store/hooks";
import {AppKitProvider} from "./providers/AppKitProvider";
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {SocketProvider} from "./context/SocketContext";
import {TOAST_CONFIG} from "./constants/constants";
import {CASINO_NAVIGATION_ROUTES, ROUTES} from "./constants/routes";

// ============================================================
// LAZY LOADED PAGE COMPONENTS
// ============================================================

// Casino Pages
const Casino = lazy(() => import("./components/Pages/Casino/Casino"));
const MinesGame = lazy(() => import("./components/Pages/Casino/MinesGame"));
const KenoGame = lazy(() => import("./components/Pages/Casino/Keno/KenoGame"));
const Dice = lazy(() => import("./components/Pages/Casino/Dice"));
const Limbo = lazy(() => import("./components/Pages/Casino/Limbo"));
const Tower = lazy(() => import("./components/Pages/Casino/Tower/Tower"));
const CoinFlip = lazy(() => import("./components/Pages/Casino/CoinFlip"));
const AKOriginals = lazy(() => import("./components/Pages/Casino/AKOriginals"));
const Blackjack = lazy(() => import("./components/Pages/Casino/Blackjack"));
const BonusBattles = lazy(() =>
 import("./components/Pages/Casino/BonusBattles")
);
const Challenges = lazy(() => import("./components/Pages/Casino/Challenges"));
const GameShows = lazy(() => import("./components/Pages/Casino/GameShows"));
const LiveCasino = lazy(() => import("./components/Pages/Casino/LiveCasino"));
const Rollercoaster = lazy(() =>
 import("./components/Pages/Casino/Rollercoaster")
);
const Roulette = lazy(() => import("./components/Pages/Casino/Roulette"));
const Slots = lazy(() => import("./components/Pages/Casino/Slots"));
const WithChallenges = lazy(() =>
 import("./components/Pages/Casino/WithChallenges")
);
const WithSidebets = lazy(() =>
 import("./components/Pages/Casino/WithSidebets")
);
const CryptoPortfolio = lazy(() =>
 import("./components/Pages/Casino/CryptoPortfolio")
);
const Clans = lazy(() => import("./components/Pages/Casino/Clans"));

// NFT Pages
const NFTMainPage = lazy(() => import("./components/Pages/NFT/NFTMainPage"));
const Marketplace = lazy(() => import("./components/Pages/NFT/Marketplace"));
const MyNFTs = lazy(() => import("./components/Pages/NFT/MyNfts"));
const NFTLoans = lazy(() => import("./components/Pages/NFT/NFTLoans"));
const NFTLootboxes = lazy(() => import("./components/Pages/NFT/NFTLootboxes"));
const NFTMyLootboxes = lazy(() =>
 import("./components/Pages/NFT/NFTMyLootboxes")
);
const NFTMyLoans = lazy(() => import("./components/Pages/NFT/NFTMyLoans"));
const NFTMyPurchases = lazy(() =>
 import("./components/Pages/NFT/NFTMyPurchases")
);
const NFTMySales = lazy(() => import("./components/Pages/NFT/NFTMySales"));
const NFTBox = lazy(() => import("./components/Pages/NFT/NFTBox"));
const NFTExternal = lazy(() => import("./components/Pages/NFT/NFTExternal"));
const NFTDetails = lazy(() =>
 import("./components/Common/NFTDetails/NFTDetails")
);
const ManageRollbots = lazy(() =>
 import("./components/Pages/NFT/ManageRollbots")
);
const ManageSportsbots = lazy(() =>
 import("./components/Pages/NFT/ManageSportsbots")
);
const AKBots = lazy(() => import("./components/Pages/NFT/AkBots"));

// Sports Pages
const Sports = lazy(() => import("./components/Pages/Sports/Sports"));

// My Bets Page
const MyBetsPage = lazy(() => import("./components/Pages/MyBets/MyBetsPage"));

// Account Pages
const Profile = lazy(() => import("./components/home/Account/Profile/Profile"));
const BalancesPage = lazy(() =>
 import("./components/home/Account/Balances/Balances")
);
const Deposits = lazy(() =>
 import("./components/home/Account/Deposits/Deposits")
);
const Withdrawals = lazy(() =>
 import("./components/home/Account/Withdrawals/Withdrawals")
);
const Referrals = lazy(() =>
 import("./components/home/Account/Referrals/Referrals")
);
const Settings = lazy(() =>
 import("./components/home/Account/Settings/Settings")
);

// Other Pages
const AKLottery = lazy(() => import("./components/Pages/Other/AKLottery"));
const Jackpot = lazy(() => import("./components/Pages/Other/Jackpot"));
const Race25K = lazy(() => import("./components/Pages/Other/Race25k"));
const Streams = lazy(() => import("./components/Pages/Other/Streams"));

// Promotion Pages
const Promotions = lazy(() =>
 import("./components/Pages/Promotions/Promotions")
);
const MinesPromotion = lazy(() =>
 import("./components/Pages/Promotions/MinesPromotion")
);
const DicePromotion = lazy(() =>
 import("./components/Pages/Promotions/DicePromotion")
);
const KenoPromotion = lazy(() =>
 import("./components/Pages/Promotions/KenoPromotion")
);
const LimboPromotion = lazy(() =>
 import("./components/Pages/Promotions/LimboPromotion")
);
const TowerPromotion = lazy(() =>
 import("./components/Pages/Promotions/TowerPromotion")
);

// Responsible Gambling Page
const ResponsibleGambling = lazy(() =>
 import("./components/Pages/ResponsibleGambling/ResponsibleGambling")
);

// Blog Pages
const Blog = lazy(() => import("./components/Pages/Blog/Blog"));
const BlogDetail = lazy(() => import("./components/Pages/Blog/BlogDetail"));

// Background Animation (already lazy)
const BackgroundAnimation = lazy(() =>
 import("./components/Common/BackgroundAnimation/BackgroundAnimation")
);

// ============================================================
// ROUTE CONFIGURATIONS
// ============================================================

const routesSportsLayout = [
 {path: "/sports", component: Sports},
 {path: "/nft/marketplace", component: Marketplace},
 {path: "/nft/marketplace/my-sales", component: NFTMySales},
 {path: "/nft/marketplace/my-purchases", component: NFTMyPurchases},
 {path: "/nft/marketplace/box", component: NFTBox},
 {path: "/nft/portfolio", component: MyNFTs},
 {path: "/nft/my-loans", component: NFTMyLoans},
 {path: "/nft/external", component: NFTExternal},
 {path: "/nft/lootboxes/play", component: NFTLootboxes},
 {path: "/nft/lootboxes/manage", component: NFTMyLootboxes},
 {path: "/nft/details", component: NFTDetails},
 {path: "/nft/rollbot/:tab", component: ManageRollbots},
 {path: "/nft/sportsbots/:tab", component: ManageSportsbots},
];

const routesBets = [{path: "/my-bets", component: MyBetsPage}];

const CASINO_NAVIGATION_PATHS = new Set(CASINO_NAVIGATION_ROUTES);

const routesContentLayout = [
 {path: "/", component: HomeAppBar},
 {path: "/casino", component: Casino},
 {path: "/games/casino/mines", component: MinesGame},
 {path: "/games/casino/keno", component: KenoGame},
 {path: "/games/casino/dice", component: Dice},
 {path: "/games/casino/limbo", component: Limbo},
 {path: "/games/casino/tower", component: Tower},
 {path: "/games/casino/coin-flip", component: CoinFlip},
 {path: "/raypto-originals", component: AKOriginals},
 {path: "/blackjack", component: AKOriginals},
 {path: "/bonus-battles", component: AKOriginals},
 {path: "/challenges", component: AKOriginals},
 {path: "/game-shows", component: GameShows},
 {path: "/live-casino", component: LiveCasino},
 {path: "/rollercoaster", component: Rollercoaster},
 {path: "/roulette", component: Roulette},
 {path: "/slots", component: Slots},
 {path: "/with-challenges", component: WithChallenges},
 {path: "/with-sidebets", component: AKOriginals},
 {path: "/crypto-portfolio", component: CryptoPortfolio},
 {path: "/clans", component: Clans},
 {path: "/lottery", component: AKLottery},
 {path: "/jackpot", component: Jackpot},
 {path: "/streams", component: Streams},
 {path: "/25k-race", component: Race25K},
 {path: "/nft", component: NFTMainPage},
 {path: "/nft/lobby/:tab", component: AKBots},
 {path: "/nft/loans", component: NFTLoans},
 {path: "/nft/details/:nftId", component: NFTDetails},
 {path: "/casino1", component: Casino},
 {path: "/casino2", component: Casino},
 {path: "/casino3", component: Casino},
 {path: "/casino4", component: Casino},
 {path: "/casino5", component: Casino},
 {path: "/casino6", component: Casino},
 {path: "/casino8", component: Casino},
 {path: "/casino9", component: Casino},
 {path: "/casino10", component: Casino},
 {path: "/casino11", component: Casino},
 {path: "/casino12", component: Casino},
 {path: "/casino13", component: Casino},
 {path: "/casino14", component: Casino},
 {path: "/casino15", component: Casino},
 {path: "/casino16", component: Casino},
 {path: "/casino17", component: Casino},
 {path: "/casino18", component: Casino},
];

const casinoNavigationRoutes = routesContentLayout;
const standardContentRoutes = routesContentLayout.filter(
 (route) => !CASINO_NAVIGATION_PATHS.has(route.path)
);

const routesAccountLayout = [
 {path: "/account/profile", component: Profile},
 {path: "/account/balances", component: BalancesPage},
 {path: "/account/referrals/:tab", component: Referrals},
 {path: "/account/deposits/:tab", component: Deposits},
 {path: "/account/withdrawals/:tab", component: Withdrawals},
 {path: "/account/settings", component: Settings},
];

const routesSimpleLayout = [
 {path: ROUTES.PROMOTIONS, component: Promotions},
 {path: ROUTES.PROMOTIONS_MINES, component: MinesPromotion},
 {path: ROUTES.PROMOTIONS_DICE, component: DicePromotion},
 {path: ROUTES.PROMOTIONS_KENO, component: KenoPromotion},
 {path: ROUTES.PROMOTIONS_LIMBO, component: LimboPromotion},
 {path: ROUTES.PROMOTIONS_TOWER, component: TowerPromotion},
 // Responsible Gambling routes
 {path: ROUTES.RESPONSIBLE_GAMBLING, component: ResponsibleGambling},
 {path: `${ROUTES.RESPONSIBLE_GAMBLING}/:tab`, component: ResponsibleGambling},
 // Blog routes
 {path: "/blog", component: Blog},
 {path: "/blog/:slug", component: BlogDetail},
];

// ============================================================
// LAYOUT COMPONENTS
// ============================================================

const ContentLayoutWrapper = ({isTabletScreen}) => (
 <ContentLayout isTabletScreen={isTabletScreen}>
  <Outlet />
 </ContentLayout>
);

// Suspense wrapper for lazy-loaded route components
const LazyRoute = ({Component}) => (
 <Suspense fallback={<PageLoader />}>
  <Component />
 </Suspense>
);

// ============================================================
// APP COMPONENT
// ============================================================

function App() {
 const {isTabletScreen} = useAppSelector((state) => state.ui);

 const googleTranslateElementInit = () => {
  new window.google.translate.TranslateElement(
   {
    pageLanguage: "en",
    autoDisplay: false,
   },
   "google_translate_element"
  );
 };

 useEffect(() => {
  var addScript = document.createElement("script");
  addScript.setAttribute(
   "src",
   "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
  );
  document.body.appendChild(addScript);
  window.googleTranslateElementInit = googleTranslateElementInit;
 }, []);

 return (
  <BrowserRouter>
   <div id="google_translate_element" style={{display: "none"}}></div>
   <AppKitProvider>
    <NetworkStatusModal />
    <SocketProvider>
     <ScrollToTop />
     <SideBar className="main-sidebar" />
     <PageLayout className="main-page-layout">
      <NavBar className="main-navigation-bar" />

      <Suspense fallback={null}>
       <BackgroundAnimation></BackgroundAnimation>
      </Suspense>
      {/* Sports Layout Routes */}
      <Routes>
       {routesSportsLayout.map((route) => (
        <Route
         key={route.path}
         path={route.path}
         element={
          <SportsContentLayout isTabletScreen={isTabletScreen}>
           <LazyRoute Component={route.component} />
          </SportsContentLayout>
         }
        />
       ))}
      </Routes>

      {/* Content Layout Routes */}
      <Routes>
       <Route
        element={<ContentLayoutWrapper isTabletScreen={isTabletScreen} />}
       >
        <Route element={<CasinoNavigationLayout />}>
         {casinoNavigationRoutes.map((route) => (
          <Route
           key={route.path}
           path={route.path}
           element={<LazyRoute Component={route.component} />}
          />
         ))}
        </Route>
        {standardContentRoutes.map((route) => (
         <Route
          key={route.path}
          path={route.path}
          element={<LazyRoute Component={route.component} />}
         />
        ))}
       </Route>
      </Routes>

      {/* Bets Routes */}
      <Routes>
       {routesBets.map((route) => (
        <Route
         key={route.path}
         path={route.path}
         element={<LazyRoute Component={route.component} />}
        />
       ))}
      </Routes>

      {/* Account Layout Routes */}
      <Routes>
       {routesAccountLayout.map((route) => (
        <Route
         key={route.path}
         path={route.path}
         element={
          <ContentLayout isTabletScreen={isTabletScreen}>
           <ProtectedRoute>
            <AccountPageLayout>
             <LazyRoute Component={route.component} />
            </AccountPageLayout>
           </ProtectedRoute>
          </ContentLayout>
         }
        />
       ))}
      </Routes>

      {/* Simple Layout Routes (Promotions) */}
      <div>
       <Routes>
        {routesSimpleLayout.map((route) => (
         <Route
          key={route.path}
          path={route.path}
          element={
           <ContentLayout isTabletScreen={isTabletScreen}>
            <LazyRoute Component={route.component} />
           </ContentLayout>
          }
         />
        ))}
       </Routes>
      </div>

      <ToastContainer
       position="top-right"
       autoClose={3000}
       hideProgressBar={false}
       newestOnTop={false}
       closeOnClick
       rtl={false}
       pauseOnFocusLoss
       draggable
       pauseOnHover
       className="custom-toast"
       theme="dark"
       limit={TOAST_CONFIG.TOAST_LIMIT}
      />
     </PageLayout>
    </SocketProvider>
   </AppKitProvider>
  </BrowserRouter>
 );
}

export default App;
