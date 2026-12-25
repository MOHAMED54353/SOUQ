import api from "./api";

export const getWishlist = async () => (await api.get("/wishlist")).data;
export const addToWishlist = (productId) => api.post("/wishlist", { productId });
export const removeFromWishlist = (productId) => api.delete(`/wishlist/${productId}`);