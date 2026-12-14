import memoize from 'memoize-one';
import ApiClient from './apiClient';

import LocalMode from '../constants/LocalMode';

const generateAgileApiClient = memoize(url => new ApiClient(url));

export const apiService = {
    getAgileApiClient: store => {
        if (LocalMode.serviceURL !== null) {
            return generateAgileApiClient(`${LocalMode.serviceURL}/agile-svcs/`);
        } else {
            return generateAgileApiClient(`/`);
        }
    }
}
