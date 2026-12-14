import { combineReducers } from 'redux';
import { notificationReducer } from './notification';
import { configReducer } from './config';
import { securityReducer, DISPATCH_LOGOUT } from './security';
import { gameReducer } from './game';
import { storyReducer } from './story';
import { pointTransactionReducer } from './pointTransaction';

const appReducer = combineReducers({
    security: securityReducer,
    notification: notificationReducer,
    config: configReducer,
    game: gameReducer,
    story: storyReducer,
    pointTransaction: pointTransactionReducer
});

export default function(state, action) {
    if (action.type === DISPATCH_LOGOUT) {
        state = undefined;
    }
    return appReducer(state, action);
}
