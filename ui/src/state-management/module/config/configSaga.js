import { success, pending, failure } from '../../reduxPromiseActionNames';
import { put, call, takeLatest, all } from 'redux-saga/effects';
import { FETCH_POINT_LOOKUP } from './configAction';

function* fetchPointLookupSaga(action) {
    const { storyPointApiClient } = action;
    let lookupData;
    yield put({ type: pending(FETCH_POINT_LOOKUP) });

    try {
        const response = yield call(storyPointApiClient.get, 'lookup/points');
        lookupData = {
            FIBONACCI: response.data.filter(lkpObj => lkpObj.lkpCode === 'FIBONACCI'),
            MODIFIED_FIBONACCI: response.data.filter(lkpObj => lkpObj.lkpCode === 'MODIFIED_FIBONACCI'),
            T_SHIRTS: response.data.filter(lkpObj => lkpObj.lkpCode === 'T_SHIRTS'),
            POWER_TWO: response.data.filter(lkpObj => lkpObj.lkpCode === 'POWER_TWO')
        }
        yield put({ type: success(FETCH_POINT_LOOKUP), payload: lookupData });
    } catch (error) {
        yield put({ type: failure(FETCH_POINT_LOOKUP), payload: error });
    }

}

export function* configRootSaga() {
    yield all([
        takeLatest(FETCH_POINT_LOOKUP, fetchPointLookupSaga)
    ]);
};
