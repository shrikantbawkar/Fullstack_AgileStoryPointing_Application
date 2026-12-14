import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { Route, Redirect, withRouter } from 'react-router-dom';
import _ from 'lodash';
import { securitySelector } from '../../../state-management/module/rootSelectors'
import PageNotFound from '../PageNotFound';

const ProtededRoute = ({ component, children, isAuthenticated, userInfo, participantInfo, path, location, participantAccess, adminAccess, history, ...rest }) => {
    if (isAuthenticated) {
        if ((userInfo && userInfo.id !== null && userInfo.isActive === 'N') || (participantInfo && participantInfo.id !== null && participantInfo.isActive === 'N')) {
            return (
                <div><br />User is not activated! Please contact admin to activate you.</div>
            );
        }
        if ((userInfo && userInfo.id !== null) || (participantInfo && participantInfo.id !== null && participantAccess)) {
            if ((adminAccess && (userInfo && userInfo.isAdmin === 'Y')) || !adminAccess) {
                return <Route {...rest} component={component}>{children}</Route>
            } else {
                return (
                    <div><br />You need admin privileges to access this page</div>
                );
            }
        } else {
            return (
                <div><br />You  do not have privileges to access this page</div>
            );
        }
    } else if (path === '/do-pointing/:id') {
        history.push(`/participant-login?redirect=${location.pathname}`);
        return <></>
    } else {
        return <Redirect to={{ pathname: '/login' }} />
    }

}

ProtededRoute.defaultProps = {
    component: null
}

ProtededRoute.propTypes = {
    ...Route.propTypes,
    component: PropTypes.oneOfType([PropTypes.func, PropTypes.shape()]),
    isAuthenticated: PropTypes.bool.isRequired
}

const mapStateToProps = state => ({
    isAuthenticated: securitySelector.getIsAuthenticated(state),
    userInfo: securitySelector.getUserInfo(state),
    participantInfo: securitySelector.getParticipantInfo(state)
});

export default compose(
    withRouter,
    connect(mapStateToProps)
)(ProtededRoute);
