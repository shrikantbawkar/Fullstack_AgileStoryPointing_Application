import { CREATE_GAME, FETCH_GAMES, FETCH_GAME, UPDATE_GAME } from './gameAction';
import { success, pending, failure } from '../../reduxPromiseActionNames';

const initialState = {
    isLoading: false,
    games: [],
    game: {}
}

export default (state = initialState, action) => {
    const { type, payload } = action;

    switch (type) {
        case pending(CREATE_GAME):
            return {
                ...state,
                isLoading: true
            };
        case success(CREATE_GAME):
            return {
                ...state,
                isLoading: false
            };
        case failure(CREATE_GAME):
            return {
                ...state,
                isLoading: false
            };
        case pending(UPDATE_GAME):
            return {
                ...state,
                isLoading: true
            };
        case success(UPDATE_GAME):
            return {
                ...state,
                isLoading: false
            };
        case failure(UPDATE_GAME):
            return {
                ...state,
                isLoading: false
            };
        case pending(FETCH_GAMES):
            return {
                ...state,
                isLoading: true
            };
        case success(FETCH_GAMES):
            return {
                ...state,
                games: payload,
                isLoading: false
            };
        case failure(FETCH_GAMES):
            return {
                ...state,
                isLoading: false
            };
        case pending(FETCH_GAME):
            return {
                ...state,
                isLoading: true
            };
        case success(FETCH_GAME):
            return {
                ...state,
                game: payload,
                isLoading: false
            };
        case failure(FETCH_GAME):
            return {
                ...state,
                isLoading: false
            };
        default:
            return state;
    }
}
