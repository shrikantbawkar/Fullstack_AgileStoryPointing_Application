export const CREATE_GAME = 'game/CREATE_GAME';
export const UPDATE_GAME = 'game/UPDATE_GAME';
export const FETCH_GAMES = 'game/FETCH_GAMES';
export const FETCH_GAME = 'game/FETCH_GAME';

export const createGame = (requestBody, history) => ({
    type: CREATE_GAME,
    requestBody,
    history
});

export const updateGame = (requestBody, isFinalized = false) => ({
    type: UPDATE_GAME,
    requestBody,
    isFinalized
});

export const fetchGames = (requestBody) => ({
    type: FETCH_GAMES,
    requestBody
});

export const fetchGame = (gameId) => ({
    type: FETCH_GAME,
    gameId
});
