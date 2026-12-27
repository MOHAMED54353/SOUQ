import api from "./api";

export const updateMe = (values) => api.put("/users/updateMe/", values);
export const changePassword = (values) => api.put("/users/changeMyPassword", values);

export const getAddresses = async () => (await api.get("/addresses")).data.data;
export const addAddress = (values) => api.post("/addresses", values);
export const removeAddress = (id) => api.delete(`/addresses/${id}`);