export const DISPATCH_NOTIFICATION = 'notification/DISPATCH_NOTIFICATION';
export const RESET_NOTIFICATION = 'notification/RESET_NOTIFICATION';

export const dispatchNotification = (message, type) => ({
    type: DISPATCH_NOTIFICATION,
    notification: {
        message,
        type
    }
});

export const resetNotification = () => ({
    type: RESET_NOTIFICATION
});
