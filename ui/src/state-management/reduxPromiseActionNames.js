import { ActionType } from 'redux-promise-middleware';

export const success = action => `${action}_${ActionType.Fulfilled}`;

export const pending = action => `${action}_${ActionType.Pending}`;

export const failure = action => `${action}_${ActionType.Rejected}`;
