import { ADD_POINT, RESET_POINTS, FETCH_PARTICIPANTS, UPDATE_GAME_DATA } from './pointTransactionAction';
import { success, pending, failure } from '../../reduxPromiseActionNames';

const initialState = {
    isLoading: false,
    participants: [],
    pointedTransactions: [],
    game: {}
}

export default (state = initialState, action) => {
    const { type, payload } = action;

    switch (type) {
        case pending(ADD_POINT):
            return {
                ...state,
                isLoading: true
            };
        case success(ADD_POINT):
            return {
                ...state,
                isLoading: false
            };
        case failure(ADD_POINT):
            return {
                ...state,
                isLoading: false
            };
        case pending(RESET_POINTS):
            return {
                ...state,
                isLoading: true
            };
        case success(RESET_POINTS):
            return {
                ...state,
                isLoading: false
            };
        case failure(RESET_POINTS):
            return {
                ...state,
                isLoading: false
            };
        case pending(FETCH_PARTICIPANTS):
            return {
                ...state,
                isLoading: true
            };
        case success(FETCH_PARTICIPANTS):
            return {
                ...state,
                participants: payload.participants,
                pointedTransactions: payload.pointedTransactions,
                game: payload.game,
                isLoading: false
            };
        case failure(FETCH_PARTICIPANTS):
            return {
                ...state,
                isLoading: false
            };
        case UPDATE_GAME_DATA:
            return {
                ...state,
                game: payload.game
            };
        default:
            return state;
    }
}
