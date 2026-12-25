import api from "./api";

// The cart uses API v2
const v2 = { baseURL: "https://ecommerce.routemisr.com/api/v2" };

export const getCart = async () => {
    try {
        return (await api.get("/cart", v2)).data;
    } catch (error) {
        // The API answers 404 when the user has no cart yet
        if (error.response?.status === 404) return { numOfCartItems: 0, data: { products: [] } };
        throw error;
    }
};

export const addToCart = (productId) => api.post("/cart", { productId }, v2);
export const updateCartItem = ({ productId, count }) => api.put(`/cart/${productId}`, { count }, v2);
export const removeCartItem = (productId) => api.delete(`/cart/${productId}`, v2);
export const clearCart = () => api.delete("/cart", v2);