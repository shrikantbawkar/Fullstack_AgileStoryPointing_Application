export const ADD_POINT = 'pointTransaction/ADD_POINT';
export const RESET_POINTS = 'pointTransaction/RESET_POINTS';
export const FETCH_PARTICIPANTS = 'pointTransaction/FETCH_PARTICIPANTS';
export const UPDATE_GAME_DATA = 'pointTransaction/UPDATE_GAME_DATA';

export const addPoint = (requestBody) => ({
    type: ADD_POINT,
    requestBody
});

export const resetPoints = (requestBody) => ({
    type: RESET_POINTS,
    requestBody
});

export const fetchParticipants = (gameId) => ({
    type: FETCH_PARTICIPANTS,
    gameId
});
