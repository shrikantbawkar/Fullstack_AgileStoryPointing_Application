export const DISPATCH_AUTHENTICATE = 'security/DISPATCH_AUTHENTICATE';
export const PARTICIPANT_AUTHENTICATE = 'security/PARTICIPANT_AUTHENTICATE';
export const INACTIVATE_PARTICIPANT = 'security/INACTIVATE_PARTICIPANT';
export const ACTIVARE_USER = 'security/ACTIVARE_USER';
export const DO_REGISTRATION = 'security/DO_REGISTRATION';
export const RESET_REGISTRATION = 'security/RESET_REGISTRATION';
export const FETCH_AUTH = 'security/FETCH_AUTH';
export const DISPATCH_LOGOUT = 'security/DISPATCH_LOGOUT';

export const dispatchAuthenticate = (requestBody, history) => ({
    type: DISPATCH_AUTHENTICATE,
    requestBody,
    history
});

export const participantAuthenticate = (requestBody, history, returnRoute) => ({
    type: PARTICIPANT_AUTHENTICATE,
    requestBody,
    history,
    returnRoute
});

export const inActivateParticipant = (requestBody) => ({
    type: INACTIVATE_PARTICIPANT,
    requestBody
});

export const activateUser = (requestBody) => ({
    type: ACTIVARE_USER,
    requestBody
});

export const doRegister = (requestBody) => ({
    type: DO_REGISTRATION,
    requestBody
});

export const resetRegister = () => ({
    type: RESET_REGISTRATION,
});

export const fetchAuth = () => ({
    type: FETCH_AUTH
});

export const dispatchLogout = () => ({
    type: DISPATCH_LOGOUT
});
