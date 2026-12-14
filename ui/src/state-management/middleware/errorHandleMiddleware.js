import { DISPATCH_NOTIFICATION } from '../module/notification';
import notificationConfig from '../../shared/constants/Notification';

export default function errorHandleMiddleware() {
    return store => next => action => {
        next(action);
        if (action.type && action.type.indexOf('_REJECTED') !== -1) {
            store.dispatch({
                type: DISPATCH_NOTIFICATION,
                notification: {
                    message: action.payload.response.data.message,
                    type: notificationConfig.ERROR
                }
            });
            return;
        }
    }
}
