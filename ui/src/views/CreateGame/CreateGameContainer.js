import { connect } from 'react-redux';
import { gameSelector, securitySelector } from "../../state-management/module/rootSelectors";
import { CreateGameView } from './CreateGameView';
import { createGame } from '../../state-management/module/game';

const mapStateToProps = state => ({
    isLoading: gameSelector.getIsLoading(state),
    userInfo: securitySelector.getUserInfo(state)
});

const mapDispatchToProps = {
    createGame
};

export const CreateGameContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(CreateGameView);
