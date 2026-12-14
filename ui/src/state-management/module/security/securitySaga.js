import { success, pending, failure } from '../../reduxPromiseActionNames';
import { put, call, takeLatest, takeLeading, all } from 'redux-saga/effects';
import { LocalMode } from '../../../shared/constants';
import { DISPATCH_AUTHENTICATE, FETCH_AUTH, DO_REGISTRATION, PARTICIPANT_AUTHENTICATE, INACTIVATE_PARTICIPANT, ACTIVARE_USER } from './securityAction';
import { DISPATCH_NOTIFICATION } from '../notification';
import notificationConfig from '../../../shared/constants/Notification';
import { FETCH_POINT_LOOKUP } from '../config/configAction';

function* getAuthTokenSaga(action) {
    const { storyPointApiClient, requestBody, history } = action;
    let userData;
    yield put({ type: pending(FETCH_AUTH) });

    try {
        const response = yield call(storyPointApiClient.post, 'auth/login', requestBody);
        userData = response.data;
        yield put({ type: success(FETCH_AUTH), payload: userData });
        yield put({ type: PARTICIPANT_AUTHENTICATE, requestBody: {
            displayName: `${userData.firstName} ${userData.lastName}`,
            emailId: userData.emailId,
            isSpectator: userData.isSpectator
        } });
        yield history.push('/dashboard');
    } catch (error) {
        yield put({ type: failure(FETCH_AUTH), payload: error });
    }

}

function* doRegisterSaga(action) {
    const { storyPointApiClient, requestBody } = action;
    let userData;
    yield put({ type: pending(DO_REGISTRATION) });

    try {
        const response = yield call(storyPointApiClient.post, 'auth/register', requestBody);
        userData = response.data;
        yield put({ type: success(DO_REGISTRATION), payload: userData });
    } catch (error) {
        yield put({ type: failure(DO_REGISTRATION), payload: error });
    }

}

function* participantAuthenticateSaga(action) {
    const { storyPointApiClient, requestBody, history, returnRoute } = action;
    let userData;
    yield put({ type: pending(PARTICIPANT_AUTHENTICATE) });

    try {
        const response = yield call(storyPointApiClient.post, 'auth/loginParticipant', requestBody);
        userData = response.data;
        yield put({ type: success(PARTICIPANT_AUTHENTICATE), payload: userData });
        yield put({ type: FETCH_POINT_LOOKUP });
        if (typeof history !== 'undefined') {
            yield history.push(`${returnRoute}`);
        }
    } catch (error) {
        yield put({ type: failure(PARTICIPANT_AUTHENTICATE), payload: error });
    }

}

function* inActivateParticipantSaga(action) {
    const { storyPointApiClient, requestBody } = action;
    let userData;
    yield put({ type: pending(INACTIVATE_PARTICIPANT) });

    try {
        const response = yield call(storyPointApiClient.put, 'auth/inActivateParticipant', requestBody);
        userData = response.data;
        yield put({ type: success(INACTIVATE_PARTICIPANT), payload: userData });
    } catch (error) {
        yield put({ type: failure(INACTIVATE_PARTICIPANT), payload: error });
    }

}

function* activateUserSaga(action) {
    const { storyPointApiClient, requestBody } = action;
    let userData;
    yield put({ type: pending(ACTIVARE_USER) });

    try {
        const response = yield call(storyPointApiClient.put, 'auth/activateUser', requestBody);
        userData = response.data;
        yield put({ type: success(ACTIVARE_USER), payload: userData });
        yield put({
            type: DISPATCH_NOTIFICATION,
            notification: {
                message: userData,
                type: notificationConfig.SUCCESS
            }
        });
    } catch (error) {
        yield put({ type: failure(ACTIVARE_USER), payload: error });
    }

}

export function* securityRootSaga() {
    yield all([
        takeLatest(DISPATCH_AUTHENTICATE, getAuthTokenSaga),
        takeLatest(PARTICIPANT_AUTHENTICATE, participantAuthenticateSaga),
        takeLatest(INACTIVATE_PARTICIPANT, inActivateParticipantSaga),
        takeLatest(ACTIVARE_USER, activateUserSaga),
        takeLatest(DO_REGISTRATION, doRegisterSaga),
        takeLeading(FETCH_AUTH, getAuthTokenSaga)
    ]);
};
