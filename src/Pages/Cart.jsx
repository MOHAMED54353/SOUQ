import { Link, Navigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/api";
import { clearCart, getCart, removeCartItem, updateCartItem } from "../api/cartService";
import "../Css/Cart.css";

const formatPrice = (value = 0) => `${value.toLocaleString("en-US")} EGP`;

const Cart = () => {
    const { user, logout } = useAuth();
    const queryClient = useQueryClient();
    const queryKey = ["cart", user?.email];

    const { data, isPending, isError, error, refetch } = useQuery({
        queryKey,
        queryFn: getCart,
        enabled: Boolean(user),
    });

    const options = {
        onSuccess: () => queryClient.invalidateQueries({ queryKey }),
        onError: (err) => {
            if (err.response?.status === 401) logout();
            toast.error(getErrorMessage(err));
        },
    };
    const update = useMutation({ mutationFn: updateCartItem, ...options });
    const remove = useMutation({ mutationFn: removeCartItem, ...options });
    const clear = useMutation({ mutationFn: clearCart, ...options });
    const isBusy = update.isPending || remove.isPending || clear.isPending;

    if (!user) return <Navigate to="/login" state={{ from: "/cart" }} replace />;

    if (isPending) {
        return (
            <div className="page-loader">
                <span className="spinner-border" role="status" aria-label="Loading cart" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="empty-state">
                <h2 className="h5">Couldn't load your cart</h2>
                <p>{getErrorMessage(error)}</p>
                <button type="button" className="btn btn-primary" onClick={() => refetch()}>Try Again</button>
            </div>
        );
    }

    const items = data.data?.products ?? [];

    if (items.length === 0) {
        return (
            <div className="empty-state">
                <ShoppingBag size={56} />
                <h2 className="h4">Your cart is empty</h2>
                <p>Add some products and they will show up here.</p>
                <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
            </div>
        );
    }

    const total = data.data.totalCartPrice;

    return (
        <div className="container py-4 py-lg-5">
            <div className="d-flex align-items-center justify-content-between gap-3 mb-4">
                <h1 className="h2 mb-0">Shopping Cart</h1>
                <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={isBusy}
                    onClick={() => window.confirm("Remove all products from your cart?") && clear.mutate()}
                >
                    Clear Cart
                </button>
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                        {items.map(({ product, count, price }) => (
                            <li className="cart-item" key={product._id}>
                                <img src={product.imageCover} alt="" className="cart-item__image" />

                                <div className="cart-item__info">
                                    <Link to={`/products/${product._id}`} className="cart-item__title">
                                        {product.title}
                                    </Link>
                                    <span className="small text-body-secondary">{product.brand?.name}</span>
                                    <span className="small">{formatPrice(price)}</span>
                                </div>

                                <div className="cart-item__actions">
                                    <div className="quantity">
                                        <button
                                            type="button"
                                            aria-label="Decrease quantity"
                                            disabled={isBusy || count <= 1}
                                            onClick={() => update.mutate({ productId: product._id, count: count - 1 })}
                                        >
                                            <Minus size={15} />
                                        </button>
                                        <span>{count}</span>
                                        <button
                                            type="button"
                                            aria-label="Increase quantity"
                                            disabled={isBusy}
                                            onClick={() => update.mutate({ productId: product._id, count: count + 1 })}
                                        >
                                            <Plus size={15} />
                                        </button>
                                    </div>

                                    <strong>{formatPrice(price * count)}</strong>

                                    <button
                                        type="button"
                                        className="icon-btn"
                                        aria-label={`Remove ${product.title}`}
                                        disabled={isBusy}
                                        onClick={() => remove.mutate(product._id)}
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="col-lg-4">
                    <aside className="summary-card">
                        <h2 className="h5 mb-3">Order Summary</h2>
                        <div className="summary-card__row">
                            <span>Items</span>
                            <span>{data.numOfCartItems}</span>
                        </div>
                        <div className="summary-card__row summary-card__total">
                            <span>Total</span>
                            <span>{formatPrice(total)}</span>
                        </div>

                        <Link to="/checkout" className="btn btn-primary w-100 mt-2">Proceed to Checkout</Link>
                        <Link to="/shop" className="btn btn-secondary w-100 mt-2">Continue Shopping</Link>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Cart;