import { CREATE_STORY, FETCH_STORIES, UPDATE_STORY_POINT, CREATE_BULK_STORY } from './storyAction';
import { success, pending, failure } from '../../reduxPromiseActionNames';

const initialState = {
    isLoading: false,
    stories: []
}

export default (state = initialState, action) => {
    const { type, payload } = action;

    switch (type) {
        case pending(CREATE_STORY):
            return {
                ...state,
                isLoading: true
            };
        case success(CREATE_STORY):
            return {
                ...state,
                isLoading: false
            };
        case failure(CREATE_STORY):
            return {
                ...state,
                isLoading: false
            };
        case pending(CREATE_BULK_STORY):
            return {
                ...state,
                isLoading: true
            };
        case success(CREATE_BULK_STORY):
            return {
                ...state,
                isLoading: false
            };
        case failure(CREATE_BULK_STORY):
            return {
                ...state,
                isLoading: false
            };
        case pending(UPDATE_STORY_POINT):
            return {
                ...state,
                isLoading: true
            };
        case success(UPDATE_STORY_POINT):
            return {
                ...state,
                stories: state.stories.map(
                    story => payload.id === story.id ? payload : story
                ),
                isLoading: false
            };
        case failure(UPDATE_STORY_POINT):
            return {
                ...state,
                isLoading: false
            };
        case pending(FETCH_STORIES):
            return {
                ...state,
                isLoading: true
            };
        case success(FETCH_STORIES):
            return {
                ...state,
                stories: payload,
                isLoading: false
            };
        case failure(FETCH_STORIES):
            return {
                ...state,
                isLoading: false
            };
        default:
            return state;
    }
}
