import React, {useCallback, useEffect, useMemo, useState} from "react";

//assets
import {ReactComponent as IMG1} from "../../../assets/images/Frame (28).svg?react";

import SectionHeader from "../../Common/SectionHeader/SectionHeader";
import {useAppSelector} from "../../../store/hooks";
import IMAGES from "../../../assets/images";
import NumberDropdown from "../../Common/NumberDropdown/NumberDropdown";
import useIsMobile from "../../../hooks/useIsMobile";
import CustomTable from "../../Common/CustomTable";
import CustomPagination from "../../Common/CustomPagination";
import {
 useGetBetsHistoryQuery,
 GAME_HISTORY_TYPE,
} from "../../../store/api/gamesApi";
import useSocket from "../../../context/SocketContext";
import {
 BET_FILTERS,
 GAME_TYPES,
 SOCKET_EVENTS,
 SOCKET_ROOMS,
} from "../../../constants/constants";

const currencyIcons = [
 IMAGES.ethcurrency,
 IMAGES.solcurrency,
 IMAGES.bitcoincurrency,
 IMAGES.dogecurrency,
 IMAGES.trxcurrency,
 IMAGES.bnbcurrency,
];

const BASE_FILTER_OPTIONS = [BET_FILTERS.ALL_BETS, BET_FILTERS.BIG_WINS];
const LOGGED_IN_FILTER_OPTIONS = [BET_FILTERS.MY_BETS, ...BASE_FILTER_OPTIONS];

const NewTableView = ({showOnlyMyBets = false, showPagination = false}) => {
 const {isTabletScreen, isLoggedIn} = useAppSelector((state) => state.ui);
 const isMobile = useIsMobile();
 const {socket, joinRoom, leaveRoom} = useSocket();

 // When showOnlyMyBets is true, only show MY BETS option
 const filterOptions = useMemo(() => {
  if (showOnlyMyBets) {
   return [BET_FILTERS.MY_BETS];
  }
  return isLoggedIn ? LOGGED_IN_FILTER_OPTIONS : BASE_FILTER_OPTIONS;
 }, [isLoggedIn, showOnlyMyBets]);

 // Set default to MY BETS when logged in or showOnlyMyBets, otherwise first option
 const [activeOption, setActiveOption] = useState(
  isLoggedIn || showOnlyMyBets ? BET_FILTERS.MY_BETS : filterOptions[0]
 );

 // Real-time bets from socket
 const [realtimeBets, setRealtimeBets] = useState([]);

 // Pagination state (0-indexed to match react-headless-pagination)
 const [currentPage, setCurrentPage] = useState(0);
 const itemsPerPage = 10;

 // Update active option when login status changes
 useEffect(() => {
  if (showOnlyMyBets) {
   setActiveOption(BET_FILTERS.MY_BETS);
  } else {
   setActiveOption(isLoggedIn ? BET_FILTERS.MY_BETS : filterOptions[0]);
  }
  // Clear real-time bets when logging out
  if (!isLoggedIn) {
   setRealtimeBets([]);
  }
 }, [filterOptions, isLoggedIn, showOnlyMyBets]);

 const handleOptionChange = useCallback((option) => {
  setActiveOption(option);
  setCurrentPage(0); // Reset to first page when filter changes
  // Clear real-time bets when switching tabs to ensure clean state
  setRealtimeBets([]);
 }, []);

 // Map filter option to API type
 const getHistoryType = () => {
  if (activeOption === BET_FILTERS.MY_BETS) return GAME_HISTORY_TYPE.USER;
  if (activeOption === BET_FILTERS.BIG_WINS) return GAME_HISTORY_TYPE.BIG_WINS;
  return GAME_HISTORY_TYPE.ALL;
 };

 // Fetch bets history from API
 // refetchOnMountOrArgChange ensures fresh data when switching tabs
 const {
  data: apiData,
  isLoading,
  isError,
  error,
 } = useGetBetsHistoryQuery(
  {
   type: getHistoryType(),
   limit: itemsPerPage,
   sortKey: "createdAt",
   sortDirection: -1,
   page: currentPage, // 0-indexed page number
  },
  {
   refetchOnMountOrArgChange: true, // Refetch when filter changes
  }
 );

 // Socket room management - Join/Leave allBets room for ALL BETS and BIG WINS tabs
 useEffect(() => {
  const shouldJoin =
   activeOption === BET_FILTERS.ALL_BETS ||
   activeOption === BET_FILTERS.BIG_WINS;

  if (shouldJoin) {
   joinRoom(SOCKET_ROOMS.ALL_BETS);
  }

  // Cleanup: Leave room when switching away or unmounting
  return () => {
   if (shouldJoin) {
    leaveRoom(SOCKET_ROOMS.ALL_BETS);
   }
  };
 }, [activeOption, joinRoom, leaveRoom]);

 // Socket listener for MY BETS (userGameFinished event)
 useEffect(() => {
  if (!socket || !isLoggedIn || activeOption !== BET_FILTERS.MY_BETS) return;

  const handleUserGameFinished = (payload) => {
   console.log("user game finished", payload);

   // Transform socket payload to match API data structure
   const newBet = {
    _id: payload.gameId,
    type: payload.type,
    betAmount: payload.betAmount,
    rewardAmount: payload.rewardAmount,
    rewardMultiplier: payload.rewardMultiplier,
    createdAt: payload.gameCreatedAt,
    finishedAt: payload.gameFinishAt,
    gameResult: payload.gameResult,
    isHighWin: payload.isHighWin,
   };

   // Add new bet to the beginning and keep only latest 10
   setRealtimeBets((prev) => [newBet, ...prev].slice(0, 10));
  };

  socket.on(SOCKET_EVENTS.USER_GAME_FINISHED, handleUserGameFinished);

  return () => {
   socket.off(SOCKET_EVENTS.USER_GAME_FINISHED, handleUserGameFinished);
  };
 }, [socket, isLoggedIn, activeOption]);

 // Socket listener for ALL BETS and BIG WINS (gameFinished event)
 useEffect(() => {
  if (!socket) return;
  if (
   activeOption !== BET_FILTERS.ALL_BETS &&
   activeOption !== BET_FILTERS.BIG_WINS
  )
   return;

  const handleGameFinished = (payload) => {
   // For BIG WINS, only add if isHighWin is true
   if (activeOption === BET_FILTERS.BIG_WINS && !payload.isHighWin) {
    return;
   }

   // Transform socket payload to match API data structure
   const newBet = {
    _id: payload.gameId,
    type: payload.type,
    betAmount: payload.betAmount,
    rewardAmount: payload.rewardAmount,
    rewardMultiplier: payload.rewardMultiplier,
    createdAt: payload.gameCreatedAt,
    finishedAt: payload.gameFinishAt,
    gameResult: payload.gameResult,
    isHighWin: payload.isHighWin,
    user: payload.user, // Include user data for ALL BETS and BIG WINS
   };

   // Add new bet to the beginning and keep only latest 10
   setRealtimeBets((prev) => [newBet, ...prev].slice(0, 10));
  };

  socket.on(SOCKET_EVENTS.GAME_FINISHED, handleGameFinished);

  return () => {
   socket.off(SOCKET_EVENTS.GAME_FINISHED, handleGameFinished);
  };
 }, [socket, activeOption]);

 // Combine real-time bets with API data for all filter types
 const betsData = useMemo(() => {
  const apiData_data = apiData?.data?.data || [];

  // Prepend real-time bets to API data if available
  if (realtimeBets.length > 0) {
   // Filter out duplicates by gameId
   const apiIds = new Set(apiData_data.map((bet) => bet._id));
   const uniqueRealtimeBets = realtimeBets.filter(
    (bet) => !apiIds.has(bet._id)
   );
   return [...uniqueRealtimeBets, ...apiData_data].slice(0, 10);
  }

  return apiData_data;
 }, [apiData, realtimeBets]);

 const totalCount = apiData?.data?.count || 0;
 const totalPages = Math.ceil(totalCount / itemsPerPage);

 // Map game type to game name
 const getGameName = (type) => {
  const gameNames = {
   [GAME_TYPES.DICE]: "Dice",
   [GAME_TYPES.MINES]: "Mines",
   [GAME_TYPES.KENO]: "Keno",
   [GAME_TYPES.LIMBO]: "Limbo",
   [GAME_TYPES.DRAGON_TOWER]: "Tower",
   [GAME_TYPES.CASES]: "Cases",
   [GAME_TYPES.WHEEL]: "Wheel",
   [GAME_TYPES.FLIP]: "Coin Flip",
   [GAME_TYPES.ROCK_PAPER_SCISSORS]: "RPS",
   [GAME_TYPES.SLIDE]: "Slide",
  };
  return gameNames[type];
 };

 // Define columns configuration
 const columns = useMemo(() => {
  const baseColumns = [
   {
    header: "Game",
    className: "th-collection",
    tdClassName: "game",
    accessor: "type",
    render: (row) => (
     <>
      <a>
       <div className="game-icon">
        <img loading="lazy" src={IMAGES.slotIcon} alt={getGameName(row.type)} />
       </div>

       {getGameName(row.type)}
      </a>
     </>
    ),
   },
  ];

  // Add User column only if NOT mobile AND NOT in MY BETS view
  const shouldShowUserColumn =
   !isMobile && activeOption !== BET_FILTERS.MY_BETS;

  // Add User column conditionally
  if (shouldShowUserColumn) {
   baseColumns.push({
    header: "User",
    className: "th-collection",
    tdClassName: "player",
    accessor: "user",
    render: (row) => (
     <div className="icon-name" size="14">
      <div className="name" style={{color: "white", fontWeight: "500"}}>
       {row.user?.name || row.user?.wallet?.slice(0, 6) + "..." || "Anonymous"}
      </div>
     </div>
    ),
   });
  }

  // Add additional columns only if not mobile
  if (!isMobile) {
   baseColumns.push(
    {
     header: "Transaction ID",
     className: "table-transaction-id th-borrow",
     tdClassName: "table-transaction-id table-value",
     accessor: "_id",
     render: (row) => <span>{row._id ? row._id : "-"}</span>,
    },
    {
     header: "Time & Date",
     className: "table-time-date th-borrow",
     tdClassName: "table-time-date table-value",
     accessor: "createdAt",
     render: (row) => (
      <span>
       {row.createdAt
        ? new Date(row.createdAt).toLocaleString([], {
           year: "numeric",
           month: "2-digit",
           day: "2-digit",
           hour: "2-digit",
           minute: "2-digit",
          })
        : "-"}
      </span>
     ),
    },
    {
     header: "Bet Amount",
     className: "th-borrow",
     tdClassName: "table-value",
     accessor: "betAmount",
     render: (row) => (
      <div className="flex items-center gap-1">
       <img
        loading="lazy"
        src={currencyIcons[0]}
        alt="currency"
        className="w-[14px] h-[14px]"
       />
       <span>{row.betAmount.toFixed(2)}</span>
      </div>
     ),
    },
    {
     header: "Multiplier",
     className: "th-borrow",
     tdClassName: "table-value",
     accessor: "rewardMultiplier",
     render: (row) => (
      <span>{row.rewardMultiplier?.toFixed(2) || "0.00"}x</span>
     ),
    }
   );
  }

  // Always add payout column
  baseColumns.push({
   header: "Payout",
   className: "th-borrow",
   tdClassName: "table-value",
   accessor: "rewardAmount",
   render: (row) => (
    <div className="flex items-center gap-1">
     <img
      loading="lazy"
      src={currencyIcons[0]}
      alt="currency"
      className="w-[14px] h-[14px]"
     />
     <span>{row.rewardAmount.toFixed(2)}</span>
    </div>
   ),
  });

  return baseColumns;
 }, [isMobile, activeOption ]);

 return (
  <div className="bet-header">
   <div className="bet-header-main">
    <div className="flex items-center justify-between">
     <SectionHeader
      iconHeader={null}
      casinoText=""
      hasArrows={false}
      hasFilterOptions={true}
      onOptionChange={handleOptionChange}
      filterOptions={filterOptions}
      activeOption={activeOption}
     />
    </div>
   </div>

   <CustomTable
    columns={columns}
    data={isError ? [] : betsData}
    rowKey={(row, index) => row._id || `${index}`}
    noDataText="No bets found"
    isLoading={isLoading}
    enableScrollAnimation={false}
    animationInterval={1000}
   />

   {showPagination && totalPages > 1 && (
    <CustomPagination
     totalPages={totalPages}
     page={currentPage}
     handlePageChange={setCurrentPage}
     pageRefIndicator={true}
    />
   )}
  </div>
 );
};

export default NewTableView;
