import { DISPATCH_NOTIFICATION, RESET_NOTIFICATION } from './notificationAction';

const initialState = {
    isOpen: false,
    message: '',
    notificationType: ''
}

export default (state = initialState, action) => {
    const { type, notification } = action;

    switch (type) {
        case DISPATCH_NOTIFICATION:
            return {
                ...state,
                isOpen: true,
                message: notification.message,
                notificationType: notification.type
            };
        case RESET_NOTIFICATION:
            return {
                ...state,
                ...initialState
            };
        default:
            return state;
    }
}
