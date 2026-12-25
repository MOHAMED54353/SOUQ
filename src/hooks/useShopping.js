import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/api";
import { addToCart, getCart } from "../api/cartService";
import { addToWishlist, getWishlist, removeFromWishlist } from "../api/wishlistService";

const useErrorHandler = () => {
    const { logout } = useAuth();

    return (error) => {
        if (error.response?.status === 401) {
            logout();
            toast.error("Session expired, please log in again");
            return;
        }
        toast.error(getErrorMessage(error));
    };
};

export const useWishlist = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const onError = useErrorHandler();
    const queryKey = ["wishlist", user?.email];

    const { data } = useQuery({ queryKey, queryFn: getWishlist, enabled: Boolean(user) });
    const products = user ? (data?.data ?? []) : [];

    const toggle = useMutation({
        mutationFn: ({ productId, isSaved }) =>
            isSaved ? removeFromWishlist(productId) : addToWishlist(productId),
        onSuccess: async (_, { isSaved }) => {
            await queryClient.invalidateQueries({ queryKey });
            toast.success(isSaved ? "Removed from wishlist" : "Added to wishlist");
        },
        onError,
    });

    return { products, count: products.length, toggle };
};

export const useCart = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const onError = useErrorHandler();
    const queryKey = ["cart", user?.email];

    const { data } = useQuery({ queryKey, queryFn: getCart, enabled: Boolean(user) });

    const add = useMutation({
        mutationFn: addToCart,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey });
            toast.success("Added to cart");
        },
        onError,
    });

    return { cart: data, count: user ? (data?.numOfCartItems ?? 0) : 0, add };
};