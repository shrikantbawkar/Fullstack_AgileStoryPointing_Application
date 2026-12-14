import 'react-app-polyfill/ie11';
import 'babel-polyfill';
import 'react-hot-loader/patch';
import 'react-app-polyfill/stable';
import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { HashRouter as Router, withRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import 'react-app-polyfill/ie11';
import store from './state-management/store';
import './index.css';
import App from './App';
import * as serviceWorker from './serviceWorker';

const target = document.querySelector('#root');
const AppWrapper = withRouter(props => {
    return <App />
})

ReactDOM.render(
    <IntlProvider locale='en'>
        <Provider store={store}>
            <Router>
                <AppWrapper />
            </Router>
        </Provider>
    </IntlProvider>,
    target
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
