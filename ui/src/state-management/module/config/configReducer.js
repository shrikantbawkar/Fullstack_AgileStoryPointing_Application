import { FETCH_POINT_LOOKUP } from './configAction';
import { success, pending, failure } from '../../reduxPromiseActionNames';

const initialState = {
    isLoading: false,
    pointLookup: []
}

export default (state = initialState, action) => {
    const { type, payload } = action;

    switch (type) {
        case pending(FETCH_POINT_LOOKUP):
            return {
                ...state,
                isLoading: true
            };
        case success(FETCH_POINT_LOOKUP):
            return {
                ...state,
                pointLookup: payload,
                isLoading: false
            };
        case failure(FETCH_POINT_LOOKUP):
            return {
                ...state,
                pointLookup: initialState.pointLookup,
                isLoading: false
            };
        default:
            return state;
    }
}
