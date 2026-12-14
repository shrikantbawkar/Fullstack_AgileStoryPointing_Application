import { success, pending, failure } from '../../reduxPromiseActionNames';
import { put, call, takeLatest, all } from 'redux-saga/effects';
import { CREATE_STORY, FETCH_STORIES, UPDATE_STORY_POINT, CREATE_BULK_STORY }  from './storyAction';
import { DISPATCH_NOTIFICATION } from '../notification';
import notificationConfig from '../../../shared/constants/Notification';
import { addPoint, ADD_POINT } from '../pointTransaction/pointTransactionAction';

function* createStorySaga(action) {
    const { storyPointApiClient, requestBody, history, returnRoute } = action;
    const returnRouteRef = returnRoute === 'point' ? 'do-pointing' : 'game-detail';
    let userData;
    yield put({ type: pending(CREATE_STORY) });

    try {
        const response = yield call(storyPointApiClient.post, 'story/createStory', requestBody);
        userData = response.data;
        yield put({ type: success(CREATE_STORY), payload: userData });
        yield put({
            type: DISPATCH_NOTIFICATION,
            notification: {
                message: userData,
                type: notificationConfig.SUCCESS
            }
        });
        yield history.push(`/${returnRouteRef}/${requestBody.gameId}`);
    } catch (error) {
        yield put({ type: failure(CREATE_STORY), payload: error });
    }

}

function* createBulkStoriesSaga(action) {
    const { storyPointApiClient, requestBody } = action;
    let userData;
    yield put({ type: pending(CREATE_BULK_STORY) });
    yield put({
        type: DISPATCH_NOTIFICATION,
        notification: {
            message: 'Bulk Story Upload is in progress...',
            type: notificationConfig.WARN
        }
    });
    try {
        const response = yield call(storyPointApiClient.post, 'story/createBulkStories', requestBody);
        userData = response.data;
        yield put({ type: success(CREATE_BULK_STORY), payload: userData });
        yield put({
            type: DISPATCH_NOTIFICATION,
            notification: {
                message: userData,
                type: notificationConfig.SUCCESS
            }
        });
        yield put({ type: FETCH_STORIES, requestBody: {
            gameId: requestBody[0].gameId
        }});
    } catch (error) {
        yield put({ type: failure(CREATE_BULK_STORY), payload: error });
    }

}

function* updateStoryPointSaga(action) {
    const { storyPointApiClient, requestBody } = action;
    let userData;
    yield put({ type: pending(UPDATE_STORY_POINT) });

    try {
        const response = yield call(storyPointApiClient.put, 'story/updateStory', requestBody);
        userData = response.data;
        yield put({ type: success(UPDATE_STORY_POINT), payload: requestBody });
    } catch (error) {
        yield put({ type: failure(UPDATE_STORY_POINT), payload: error });
    }

}

function* fetchStoriesSaga(action) {
    const { storyPointApiClient, requestBody, addTxnForParticipant } = action;
    let userData;
    yield put({ type: pending(FETCH_STORIES) });

    try {
        const response = yield call(storyPointApiClient.post, 'story/fetchStories', requestBody);
        userData = response.data;
        yield put({ type: success(FETCH_STORIES), payload: userData });
        if (typeof addTxnForParticipant !== 'undefined' && addTxnForParticipant) {
            yield put({ type: ADD_POINT, requestBody: {
                gameId: requestBody.gameId,
                storyId: userData && userData.length > 0 ? userData[0].id : null,
                participantId: addTxnForParticipant,
                point: null
            }});
        }
    } catch (error) {
        yield put({ type: failure(FETCH_STORIES), payload: error });
    }

}

export function* storyRootSaga() {
    yield all([
        takeLatest(CREATE_STORY, createStorySaga),
        takeLatest(CREATE_BULK_STORY, createBulkStoriesSaga),
        takeLatest(UPDATE_STORY_POINT, updateStoryPointSaga),
        takeLatest(FETCH_STORIES, fetchStoriesSaga)
    ]);
};
