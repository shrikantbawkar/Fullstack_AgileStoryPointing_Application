import { success, pending, failure } from '../../reduxPromiseActionNames';
import { put, call, takeLatest, all } from 'redux-saga/effects';
import { ADD_POINT, RESET_POINTS, FETCH_PARTICIPANTS }  from './pointTransactionAction';

function* addPointSaga(action) {
    const { storyPointApiClient, requestBody } = action;
    let userData;
    yield put({ type: pending(ADD_POINT) });

    try {
        const response = yield call(storyPointApiClient.post, 'transaction/addPoint', requestBody);
        userData = response.data;
        yield put({ type: success(ADD_POINT), payload: userData });
    } catch (error) {
        yield put({ type: failure(ADD_POINT), payload: error });
    }

}

function* resetPointsSaga(action) {
    const { storyPointApiClient, requestBody } = action;
    let userData;
    yield put({ type: pending(RESET_POINTS) });

    try {
        const response = yield call(storyPointApiClient.post, 'transaction/resetPoints', requestBody);
        userData = response.data;
        yield put({ type: success(RESET_POINTS), payload: userData });
    } catch (error) {
        yield put({ type: failure(RESET_POINTS), payload: error });
    }

}

function* fetchParticipantsSaga(action) {
    const { storyPointApiClient, gameId } = action;
    let userData;
    yield put({ type: pending(FETCH_PARTICIPANTS) });

    try {
        // const response = yield call(storyPointApiClient.get, `transaction/fetchParticipants/${gameId}`);
        const response = yield call(storyPointApiClient.get, `transaction/fetchParticipantsDetail/${gameId}`);
        userData = response.data;
        yield put({ type: success(FETCH_PARTICIPANTS), payload: userData });
    } catch (error) {
        yield put({ type: failure(FETCH_PARTICIPANTS), payload: error });
    }

}

export function* pointTransactionRootSaga() {
    yield all([
        takeLatest(ADD_POINT, addPointSaga),
        takeLatest(RESET_POINTS, resetPointsSaga),
        takeLatest(FETCH_PARTICIPANTS, fetchParticipantsSaga)
    ]);
};
