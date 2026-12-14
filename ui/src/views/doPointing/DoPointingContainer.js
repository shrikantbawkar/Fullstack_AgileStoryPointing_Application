import { connect } from 'react-redux';
import { storySelector, securitySelector, configSelector, pointTransactionSelector } from "../../state-management/module/rootSelectors";
import { DoPointingView } from './DoPointingView';
import { fetchStories, updateStoryPoint } from '../../state-management/module/story';
import { updateGame } from '../../state-management/module/game';
import { inActivateParticipant } from '../../state-management/module/security';
import { addPoint, resetPoints, fetchParticipants } from '../../state-management/module/pointTransaction';

const mapStateToProps = state => ({
    isLoading: storySelector.getIsLoading(state),
    game: pointTransactionSelector.getGame(state),
    pointLookup: configSelector.getPointLookup(state),
    userInfo: securitySelector.getUserInfo(state),
    participantInfo: securitySelector.getParticipantInfo(state),
    stories: storySelector.getStories(state),
    participants: pointTransactionSelector.getParticipants(state),
    pointedTransactions: pointTransactionSelector.getPointedTransactions(state)
});

const mapDispatchToProps = {
    updateStoryPoint, 
    fetchStories,
    updateGame,
    addPoint,
    resetPoints,
    fetchParticipants,
    inActivateParticipant
};

export const DoPointingContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(DoPointingView);
