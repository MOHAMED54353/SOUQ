import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Package } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/api";
import { getUserOrders } from "../api/orderService";
import "../Css/Orders.css";

const formatPrice = (value = 0) => `${value.toLocaleString("en-US")} EGP`;
const formatDate = (value) => new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(new Date(value));

const OrderCard = ({ order }) => {
    const [isOpen, setIsOpen] = useState(false);
    const address = order.shippingAddress;

    return (
        <li className="order">
            <div className="order__head">
                <div>
                    <h2 className="h6 mb-1">Order #{order.id ?? order._id}</h2>
                    <span className="small text-body-secondary">{formatDate(order.createdAt)}</span>
                </div>

                <div className="d-flex flex-wrap gap-2">
                    <span className={`order__status${order.isPaid ? " is-done" : ""}`}>
                        {order.isPaid ? "Paid" : "Not paid"}
                    </span>
                    <span className={`order__status${order.isDelivered ? " is-done" : ""}`}>
                        {order.isDelivered ? "Delivered" : "Not delivered"}
                    </span>
                </div>

                <strong>{formatPrice(order.totalOrderPrice)}</strong>

                <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setIsOpen((current) => !current)}
                    aria-expanded={isOpen}
                >
                    {isOpen ? "Hide Details" : "View Details"}
                    <ChevronDown size={16} className={isOpen ? "order__chevron is-open" : "order__chevron"} />
                </button>
            </div>

            {isOpen && (
                <div className="order__details">
                    <ul className="list-unstyled mb-0">
                        {order.cartItems.map(({ _id, product, count, price }) => (
                            <li className="order__item" key={_id}>
                                <img src={product?.imageCover} alt="" />
                                <div className="flex-grow-1">
                                    <p className="mb-1 fw-semibold">{product?.title}</p>
                                    <span className="small text-body-secondary">
                                        {count} × {formatPrice(price)}
                                    </span>
                                </div>
                                <span>{formatPrice(count * price)}</span>
                            </li>
                        ))}
                    </ul>

                    <p className="small mb-0 mt-3">
                        <strong>Payment:</strong> {order.paymentMethodType}
                        {address && (
                            <>
                                <br />
                                <strong>Ship to:</strong> {address.details}, {address.city} ({address.phone})
                            </>
                        )}
                    </p>
                </div>
            )}
        </li>
    );
};

const Orders = () => {
    const { user } = useAuth();
    const { data: orders = [], isPending, isError, error, refetch } = useQuery({
        queryKey: ["orders", user?.email],
        queryFn: getUserOrders,
        enabled: Boolean(user),
    });

    if (!user) return <Navigate to="/login" state={{ from: "/orders" }} replace />;

    if (isPending) {
        return (
            <div className="page-loader">
                <span className="spinner-border" role="status" aria-label="Loading orders" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="empty-state">
                <h2 className="h5">Couldn't load your orders</h2>
                <p>{getErrorMessage(error)}</p>
                <button type="button" className="btn btn-primary" onClick={() => refetch()}>Try Again</button>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="empty-state">
                <Package size={56} />
                <h2 className="h4">No orders yet</h2>
                <p>Your orders will show up here.</p>
                <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
            </div>
        );
    }

    // Newest first
    const sorted = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return (
        <div className="container py-4 py-lg-5">
            <h1 className="h2 mb-4">My Orders</h1>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                {sorted.map((order) => (
                    <OrderCard order={order} key={order._id} />
                ))}
            </ul>
        </div>
    );
};

export default Orders;