import { createStore, applyMiddleware, compose } from 'redux';
import createSagaMiddleware from 'redux-saga';

import { rootReducer, rootSaga } from './module';
import attachApiServiceMiddleware from './middleware/attachApiServiceMiddleware';
import errorHandleMiddleware from './middleware/errorHandleMiddleware';

const initialState = {};
const enhancer = [];
const sagaMiddleware = createSagaMiddleware();
const middleware = [attachApiServiceMiddleware(), errorHandleMiddleware(), sagaMiddleware];

// setup redux DevTools
const { __REDUX_DEVTOOLS_EXTENSION__ } = window;

if (typeof __REDUX_DEVTOOLS_EXTENSION__ === 'function') {
    enhancer.push(__REDUX_DEVTOOLS_EXTENSION__());
}

const composeEnhancers = compose(
    applyMiddleware(...middleware),
    ...enhancer
);
const store = createStore(rootReducer, initialState, composeEnhancers);
sagaMiddleware.run(rootSaga);

export default store;
