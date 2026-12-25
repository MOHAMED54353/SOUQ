import axios from "axios";

const api = axios.create({
    baseURL: "https://ecommerce.routemisr.com/api/v1",
});

// Attach the token to every request once the user is logged in
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.token = token;
    return config;
});

export const getErrorMessage = (error) =>
    error.response?.data?.errors?.msg ||
    error.response?.data?.message ||
    "Something went wrong, please try again";

export default api;