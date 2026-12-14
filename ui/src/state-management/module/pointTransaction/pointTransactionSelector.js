import _ from 'lodash';

export const getIsLoading = _.property('pointTransaction.isLoading');

export const getParticipants = _.property('pointTransaction.participants');

export const getPointedTransactions = _.property('pointTransaction.pointedTransactions');

export const getGame = _.property('pointTransaction.game');
