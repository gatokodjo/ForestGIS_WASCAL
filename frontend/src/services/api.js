import axios from "axios";

/*******************************************************
 * API URL
 *
 * Development:
 * http://localhost:3000
 *
 * Production:
 * https://forest.wascal-togo.org/api
 *******************************************************/

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({

    baseURL: API_URL,

    timeout: 30000,

    headers: {

        "Content-Type": "application/json"

    }

});

/*******************************************************
 * Automatically attach JWT token
 *******************************************************/

api.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("token");

        if (token) {

            config.headers.Authorization = token;

        }

        return config;

    },

    (error) => Promise.reject(error)

);

/*******************************************************
 * Global error handling
 *******************************************************/

api.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response) {

            switch (error.response.status) {

                case 401:

                    console.warn("Unauthorized");

                    break;

                case 403:

                    console.warn("Access denied");

                    break;

                case 404:

                    console.warn("Resource not found");

                    break;

                case 500:

                    console.warn("Internal server error");

                    break;

                default:

                    console.warn(error.response.data);

            }

        } else {

            console.error("Cannot connect to backend.");

        }

        return Promise.reject(error);

    }

);

export default api;