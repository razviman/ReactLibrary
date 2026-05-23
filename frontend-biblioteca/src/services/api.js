import axios from 'axios';


// instanta personalizata de axios pentru a scurta codul
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// intercepteaza toate cererile config
api.interceptors.request.use(
    (config) => {

        // preluam tokenul din localstorage si il plasam in headerul requestului
        const token = localStorage.getItem('token');
        if (token) {
            if (token.startsWith('Bearer ')) {
                config.headers.Authorization = token;
            } else {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;