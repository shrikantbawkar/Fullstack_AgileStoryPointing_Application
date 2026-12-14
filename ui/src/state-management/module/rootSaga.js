import { all } from 'redux-saga/effects';
import { securityRootSaga } from './security/securitySaga';
import { configRootSaga } from './config/configSaga';
import { gameRootSaga } from './game/gameSaga';
import { storyRootSaga } from './story/storySaga';
import { pointTransactionRootSaga } from './pointTransaction/pointTransactionSaga';

export default function* rootSaga() {
    yield all([
        securityRootSaga(),
        configRootSaga(),
        gameRootSaga(),
        storyRootSaga(),
        pointTransactionRootSaga()
    ]);
}
