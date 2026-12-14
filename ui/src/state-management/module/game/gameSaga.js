import { success, pending, failure } from '../../reduxPromiseActionNames';
import { put, call, takeLatest, all } from 'redux-saga/effects';
import { CREATE_GAME, UPDATE_GAME, FETCH_GAMES, FETCH_GAME }  from './gameAction';
import { DISPATCH_NOTIFICATION } from '../notification';
import notificationConfig from '../../../shared/constants/Notification';
import { UPDATE_GAME_DATA } from '../pointTransaction/pointTransactionAction';

function* createGameSaga(action) {
    const { storyPointApiClient, requestBody, history } = action;
    let userData;
    yield put({ type: pending(CREATE_GAME) });

    try {
        const response = yield call(storyPointApiClient.post, 'game/createGame', requestBody);
        userData = response.data;
        yield put({ type: success(CREATE_GAME), payload: userData });
        yield put({
            type: DISPATCH_NOTIFICATION,
            notification: {
                message: userData,
                type: notificationConfig.SUCCESS
            }
        });
        yield history.push('/dashboard');
    } catch (error) {
        yield put({ type: failure(CREATE_GAME), payload: error });
    }

}

function* updateGameSaga(action) {
    const { storyPointApiClient, requestBody, isFinalized } = action;
    let userData;
    yield put({ type: pending(UPDATE_GAME) });

    try {
        const response = yield call(storyPointApiClient.put, 'game/updateGame', requestBody);
        userData = response.data;
        yield put({ type: success(UPDATE_GAME), payload: userData });
        // yield put({ type: UPDATE_GAME_DATA, payload: requestBody });
        if (isFinalized) {
            yield put({
                type: DISPATCH_NOTIFICATION,
                notification: {
                    message: 'Game is finalized now!',
                    type: notificationConfig.INFO
                }
            });
        }
    } catch (error) {
        yield put({ type: failure(UPDATE_GAME), payload: error });
    }

}

function* fetchGamesSaga(action) {
    const { storyPointApiClient, requestBody } = action;
    let userData;
    yield put({ type: pending(FETCH_GAMES) });

    try {
        const response = yield call(storyPointApiClient.post, 'game/fetchGames', requestBody);
        userData = response.data;
        yield put({ type: success(FETCH_GAMES), payload: userData });
    } catch (error) {
        yield put({ type: failure(FETCH_GAMES), payload: error });
    }

}

function* fetchGameSaga(action) {
    const { storyPointApiClient, gameId } = action;
    let userData;
    yield put({ type: pending(FETCH_GAME) });

    try {
        const response = yield call(storyPointApiClient.get, `game/fetchGame/${gameId}`);
        userData = response.data;
        yield put({ type: success(FETCH_GAME), payload: userData });
    } catch (error) {
        yield put({ type: failure(FETCH_GAME), payload: error });
    }

}

export function* gameRootSaga() {
    yield all([
        takeLatest(CREATE_GAME, createGameSaga),
        takeLatest(UPDATE_GAME, updateGameSaga),
        takeLatest(FETCH_GAMES, fetchGamesSaga),
        takeLatest(FETCH_GAME, fetchGameSaga)
    ]);
};
