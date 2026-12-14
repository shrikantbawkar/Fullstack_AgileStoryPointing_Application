export const CREATE_STORY = 'game/CREATE_STORY';
export const CREATE_BULK_STORY = 'game/CREATE_BULK_STORY';
export const UPDATE_STORY_POINT = 'game/UPDATE_STORY_POINT';
export const FETCH_STORIES = 'game/FETCH_STORIES';

export const createStory = (requestBody, history, returnRoute) => ({
    type: CREATE_STORY,
    requestBody,
    history,
    returnRoute
});

export const createBulkStories = (requestBody) => ({
    type: CREATE_BULK_STORY,
    requestBody
});

export const updateStoryPoint = (requestBody) => ({
    type: UPDATE_STORY_POINT,
    requestBody
});

export const fetchStories = (requestBody, addTxnForParticipant) => ({
    type: FETCH_STORIES,
    requestBody,
    addTxnForParticipant
});
