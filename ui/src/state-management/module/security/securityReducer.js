import { actionChannel } from 'redux-saga/effects';
import { success, pending, failure } from '../../reduxPromiseActionNames';
import { FETCH_AUTH, DO_REGISTRATION, RESET_REGISTRATION, PARTICIPANT_AUTHENTICATE, INACTIVATE_PARTICIPANT, ACTIVARE_USER } from './securityAction';

const initialState = {
    isLoading: false,
    isError: false,
    isAuthenticated: false,
    registerSuccessMsg: '',
    isRegistrationFailed: false,
    authFailed: null,
    participantInfo: {
        id: null,
	    displayName: '',
	    emailId: '',
	    isActive: '',
	    isSpectator: ''
    },
    userInfo: {
        id: null,
        emailId: '',
        firstName: '',
        isActive: '',
        isAdmin: '',
        isSpectator: '',
        lastName: '',
        userName: ''
    }
}

export default (state = initialState, action) => {
    const { type, payload } = action;

    switch (type) {
        case pending(FETCH_AUTH):
            return {
                ...state,
                isLoading: true
            };
        case success(FETCH_AUTH):
            return {
                ...state,
                isLoading: false,
                authFailed: null,
                isAuthenticated: true,
                userInfo: payload
            }
        case failure(FETCH_AUTH):
            return {
                ...state,
                userInfo: initialState.userInfo,
                authFailed: payload,
                isError: true,
                isLoading: false,
                isAuthenticated: false
            }
        case pending(PARTICIPANT_AUTHENTICATE):
            return {
                ...state,
                isLoading: true
            };
        case success(PARTICIPANT_AUTHENTICATE):
            return {
                ...state,
                isLoading: false,
                participantInfo: payload,
                isAuthenticated: true
            }
        case failure(PARTICIPANT_AUTHENTICATE):
            return {
                ...state,
                participantInfo: initialState.participantInfo,
                isError: true,
                isLoading: false,
                isAuthenticated: false
            }

        case pending(INACTIVATE_PARTICIPANT):
            return {
                ...state,
                isLoading: true
            };
        case success(INACTIVATE_PARTICIPANT):
            return {
                ...state,
                isLoading: false
            }
        case failure(INACTIVATE_PARTICIPANT):
            return {
                ...state,
                isError: true,
                isLoading: false
            }
        case pending(ACTIVARE_USER):
            return {
                ...state,
                isLoading: true
            };
        case success(ACTIVARE_USER):
            return {
                ...state,
                isLoading: false
            }
        case failure(ACTIVARE_USER):
            return {
                ...state,
                isError: true,
                isLoading: false
            }
        case pending(DO_REGISTRATION):
            return {
                ...state,
                registerSuccessMsg: '',
                isLoading: true
            };
        case success(DO_REGISTRATION):
            return {
                ...state,
                isLoading: false,
                registerSuccessMsg: 'success',
                isRegistrationFailed: false
            }
        case failure(DO_REGISTRATION):
            return {
                ...state,
                isRegistrationFailed: true,
                registerSuccessMsg: 'failed',
                isLoading: false,
            }
        case RESET_REGISTRATION:
            return {
                ...initialState,
                isRegistrationFailed: false,
                registerSuccessMsg: '',
                isLoading: false,
            }
        default:
            return state;
    }
}