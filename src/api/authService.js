import api from "./api";

export const signup = (values) => api.post("/auth/signup", values);
export const signin = (values) => api.post("/auth/signin", values);