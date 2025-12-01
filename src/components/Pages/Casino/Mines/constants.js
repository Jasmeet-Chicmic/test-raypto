export const TOTAL_TILES = 25;

export const GAME_STATUS = {
  READY: "READY",
  LIVE: "LIVE",
};

// Backend game status constants
export const BACKEND_GAME_STATUS = {
  IN_PROGRESS: 1,
  FINISHED: 2,
};

export const ON_WIN_ACTIONS = {
  RESET: 1,
  INCREASE: 2,
};

export const ON_LOSS_ACTIONS = {
  RESET: 1,
  INCREASE: 2,
};

export const GAME_RESULT = {
  LOSS: 1,
  CASHED_OUT: 2,
};

export const AUTO_GAME_STATUS = {
  PENDING: 1,
  IN_PROGRESS: 2,
  FINISHED: 3,
  STOPPED: 4,
  WALLET_RAN_OUT: 5,
};

export const MINE_OBJECT = {
  HIDDEN: 0,
  GEM: 1,
  BOMB: 2,
};

export const REVEAL_ANIMATION_TYPE = {
  ONE_BY_ONE: "oneByOne",
  REVEAL_ALL: "revealAll",
};

