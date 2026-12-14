import { apiService } from '../../shared/services';

export default function attachApiServiceMiddleware() {
    return store => next => action =>
        next({
            ...action,
            storyPointApiClient: apiService.getAgileApiClient(store)
        });
}
