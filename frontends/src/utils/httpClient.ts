import axios from "axios";

export const HttpClientUser = axios.create({
    baseURL: process.env.REACT_APP_SERVICES_BASE_URL_KNOTIFY,
    headers: {
        'Content-Type': 'application/json'
    }
});