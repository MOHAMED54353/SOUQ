import api from "./api";

const getUserId = () => {
    const payload = localStorage.getItem("token").split(".")[1];
    return JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))).id;
};

export const getUserOrders = async () => (await api.get(`/orders/user/${getUserId()}`)).data;

export const createCashOrder = (cartId, shippingAddress) =>
    api.post(`/orders/${cartId}`, { shippingAddress }, { baseURL: "https://ecommerce.routemisr.com/api/v2" });

export const createCheckoutSession = (cartId, shippingAddress) =>
    api.post(`/orders/checkout-session/${cartId}`, { shippingAddress }, { params: { url: window.location.origin } });