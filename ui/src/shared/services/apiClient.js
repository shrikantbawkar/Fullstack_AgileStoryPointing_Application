import axios from 'axios';

const getData = response => response.data;

export default class ApiClient {
    baseUrlRef;
    constructor(baseUrl) {
        console.log('constructing api with baseUrl: ', baseUrl);
        this.baseUrlRef = baseUrl;
        this.axios = axios.create({ baseUrl });
    }

    get = (url, config) => {
        return this.axios.get(`${this.baseUrlRef}${url}`, {
            headers: {
                'Content-Type' : 'application/json; charset=UTF-8'
            }
        }).then(getData);
    }

    post = (url, data, config) => {
        return this.axios.post(`${this.baseUrlRef}${url}`, data, {
            headers: {
                'Content-Type' : 'application/json; charset=UTF-8'
            }
        }).then(getData);
    }

    put = (url, data, config) => {
        return this.axios.put(`${this.baseUrlRef}${url}`, data, {
            headers: {
                'Content-Type' : 'application/json; charset=UTF-8'
            }
        }).then(getData);
    }
}
