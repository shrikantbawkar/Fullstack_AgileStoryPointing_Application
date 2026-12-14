import { connect } from 'react-redux';
import { GameDetailView } from './GameDetailView';
import { updateGame, fetchGame } from '../../state-management/module/game';
import { storySelector, securitySelector, gameSelector } from "../../state-management/module/rootSelectors";
import { fetchStories, createBulkStories } from '../../state-management/module/story';

const mapStateToProps = state => ({
    isLoading: storySelector.getIsLoading(state),
    game: gameSelector.getGame(state),
    userInfo: securitySelector.getUserInfo(state),
    stories: storySelector.getStories(state)
});

const mapDispatchToProps = {
    fetchStories,
    updateGame,
    fetchGame,
    createBulkStories
};

export const GameDetailContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(GameDetailView);
