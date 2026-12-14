import _ from 'lodash';

export const getIsOpen = _.property('notification.isOpen');

export const getMessage = _.property('notification.message');

export const getNotificationType = _.property('notification.notificationType');
