import api from "./api";

export const getReviews = async (productId) => (await api.get(`/products/${productId}/reviews`)).data.data;
export const addReview = (productId, values) => api.post(`/products/${productId}/reviews`, values);
export const updateReview = (id, values) => api.put(`/reviews/${id}`, values);
export const deleteReview = (id) => api.delete(`/reviews/${id}`);

export const getCurrentUserId = () => {
    const payload = localStorage.getItem("token")?.split(".")[1];
    return payload ? JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))).id : null;
};