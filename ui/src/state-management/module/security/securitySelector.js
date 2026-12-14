import _ from 'lodash';

export const getIsLoading = _.property('security.isLoading');

export const getIsRegistrationFailed = _.property('security.isRegistrationFailed');

export const getRegisterSuccessMsg = _.property('security.registerSuccessMsg');

export const getIsError = _.property('security.isError');

export const getAuthFailed = _.property('security.authFailed');

export const getIsAuthenticated = _.property('security.isAuthenticated');

export const getUserInfo = _.property('security.userInfo');

export const getParticipantInfo = _.property('security.participantInfo');
