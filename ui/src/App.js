import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { Switch, Route, Redirect, withRouter, Link } from 'react-router-dom';
import { securitySelector } from './state-management/module/rootSelectors';
import 'primeflex/primeflex.css';
import logo from './logo.svg';
import './App.css';
import withSecurity from './shared/components/security/withSecurity';
import ProtectedRoute from './shared/components/route/ProtectedRoute';
import { LoginContainer } from './shared/components/login/Login';
import PageNotFound from './shared/components/PageNotFound';
import { RegisterContainer } from './shared/components/register/Register';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import { NotificationContainer } from './shared/components/notification/Notification';
import { DashboardContainer } from './views/dashboard/DashboardContainer';
import { CreateGameContainer } from './views/CreateGame/CreateGameContainer';
import { ConfigContainer } from './shared/components/config/Config';
import { CreateStoryContainer } from './views/CreateStory/CreateStoryContainer';
import { GameDetailContainer } from './views/gameDetail/GameDetailContainer';
import { DoPointingContainer } from './views/doPointing/DoPointingContainer';
import { ParticipantLoginContainer } from './shared/components/participantLogin/ParticipantLogin';
import { AdminContainer } from './views/admin/admin';

class App extends Component {
  static propTypes = {
    userInfo: PropTypes.shape().isRequired,
    participantInfo: PropTypes.shape().isRequired
  }

  constructor(props) {
    super(props);
  }

  render() {
    const { userInfo, participantInfo } = this.props;
    return (
      <div className="App">
        {userInfo && participantInfo && (userInfo.id !== null || participantInfo.id !== null) ? 
          <div className="p-d-flex p-p-4 p-grid welcome-container">
            <div className="p-col-3 p-text-left">{userInfo.id !== null ? <>
              <Link to='/dashboard'><i className="pi pi-home"></i>Home</Link>
              {userInfo.isAdmin === 'Y' ? <>&nbsp;&nbsp;<Link to='/admin'>Admin</Link></> : <></>}
            </> : <></>}</div>
            {userInfo.id !== null ? <div className="p-col-9 welcome-user"><strong>Welcome:</strong>&nbsp;&nbsp;{userInfo.firstName}&nbsp;{userInfo.lastName}</div> : <></>}
            {userInfo.id === null && participantInfo.id !== null ? <div className="p-col-9 welcome-user"><strong>Welcome:</strong>&nbsp;&nbsp;{participantInfo.displayName}</div> : <></>}
          </div>
        : <></>}
        <ConfigContainer />
        <NotificationContainer />
          <Switch>
            <Route
              path="/login"
              component={LoginContainer}
            />
            <Route
              path="/participant-login"
              component={ParticipantLoginContainer}
            />
            <Route
              path="/register"
              component={RegisterContainer}
            />
            <ProtectedRoute
              path="/admin"
              participantAccess={false}
              adminAccess={true}
              component={AdminContainer}
            />
            <ProtectedRoute
              path="/dashboard"
              participantAccess={false}
              adminAccess={false}
              component={DashboardContainer}
            />
            <ProtectedRoute
              path="/create-game"
              participantAccess={false}
              adminAccess={false}
              component={CreateGameContainer}
            />
            <ProtectedRoute
              path="/game-detail/:id"
              participantAccess={false}
              adminAccess={false}
              component={GameDetailContainer}
            />
            <ProtectedRoute
              path="/create-story/:id"
              participantAccess={false}
              adminAccess={false}
              component={CreateStoryContainer}
            />
            <ProtectedRoute
              path="/do-pointing/:id"
              participantAccess={true}
              adminAccess={false}
              component={DoPointingContainer}
            />
            <ProtectedRoute
              component={PageNotFound}
            />
          </Switch>
      </div>
    );
  }
}

export const mapStateToProps = state => ({
  userInfo: securitySelector.getUserInfo(state),
  participantInfo: securitySelector.getParticipantInfo(state)
});

export default compose(
  withRouter,
  // withSecurity,
  connect(mapStateToProps)
)(App);
