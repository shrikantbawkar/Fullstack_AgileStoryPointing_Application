import { connect } from 'react-redux';
import { DashboardView } from './DashboardView';

import { gameSelector, securitySelector } from "../../state-management/module/rootSelectors";
import { fetchGames } from '../../state-management/module/game';
const mapStateToProps = state => ({
    isLoading: gameSelector.getIsLoading(state),
    games: gameSelector.getGames(state),
    userInfo: securitySelector.getUserInfo(state)
});

const mapDispatchToProps = {
    fetchGames
};

export const DashboardContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(DashboardView);
