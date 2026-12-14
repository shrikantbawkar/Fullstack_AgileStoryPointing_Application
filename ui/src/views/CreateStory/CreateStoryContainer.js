import { connect } from 'react-redux';
import { storySelector, securitySelector } from "../../state-management/module/rootSelectors";
import { CreateStoryView } from './CreateStoryView';
import { createStory } from '../../state-management/module/story';

const mapStateToProps = state => ({
    isLoading: storySelector.getIsLoading(state),
    userInfo: securitySelector.getUserInfo(state)
});

const mapDispatchToProps = {
    createStory
};

export const CreateStoryContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(CreateStoryView);
