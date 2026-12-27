import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/api";
import { getCart } from "../api/cartService";
import { getAddresses } from "../api/userService";
import { createCashOrder, createCheckoutSession } from "../api/orderService";
import "../Css/Checkout.css";

const schema = z.object({
    city: z.string().trim().min(2, "Enter the city"),
    phone: z.string().regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
    details: z.string().trim().min(5, "Enter the full address"),
});

const fields = [
    { name: "city", label: "City" },
    { name: "phone", label: "Phone", type: "tel" },
    { name: "details", label: "Address Details" },
];

const payments = [
    { id: "cash", title: "Cash on Delivery", text: "Pay when you receive your order" },
    { id: "online", title: "Pay Online", text: "You will be taken to the payment page" },
];

const formatPrice = (value = 0) => `${value.toLocaleString("en-US")} EGP`;

const Checkout = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [payment, setPayment] = useState("cash");

    const cart = useQuery({ queryKey: ["cart", user?.email], queryFn: getCart, enabled: Boolean(user) });
    const { data: addresses = [] } = useQuery({
        queryKey: ["addresses", user?.email],
        queryFn: getAddresses,
        enabled: Boolean(user),
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schema), defaultValues: { city: "", phone: "", details: "" } });

    if (!user) return <Navigate to="/login" state={{ from: "/checkout" }} replace />;

    if (cart.isPending) {
        return (
            <div className="page-loader">
                <span className="spinner-border" role="status" aria-label="Loading checkout" />
            </div>
        );
    }

    if (cart.isError) {
        return (
            <div className="empty-state">
                <p>{getErrorMessage(cart.error)}</p>
                <button type="button" className="btn btn-primary" onClick={() => cart.refetch()}>Try Again</button>
            </div>
        );
    }

    const items = cart.data.data?.products ?? [];
    if (items.length === 0) return <Navigate to="/cart" replace />;

    const onSubmit = async (address) => {
        try {
            if (payment === "online") {
                const { data } = await createCheckoutSession(cart.data.cartId, address);
                window.location.assign(data.session.url);
                return;
            }

            const { data } = await createCashOrder(cart.data.cartId, address);
            navigate("/order-success", { replace: true, state: { order: data.data } });
            queryClient.invalidateQueries({ queryKey: ["cart"] });
            queryClient.invalidateQueries({ queryKey: ["orders"] });
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <div className="container py-4 py-lg-5">
            <h1 className="h2 mb-4">Checkout</h1>

            <form className="row g-4" onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="col-lg-8">
                    <section className="checkout__panel mb-4">
                        <h2 className="h5 mb-3">Shipping Information</h2>

                        {addresses.length > 0 && (
                            <div className="d-flex flex-wrap gap-2 mb-3" aria-label="Saved addresses">
                                {addresses.map(({ _id, name, city, phone, details }) => (
                                    <button
                                        type="button"
                                        className="chip"
                                        key={_id}
                                        onClick={() => reset({ city, phone, details })}
                                    >
                                        {name}
                                    </button>
                                ))}
                            </div>
                        )}

                        {fields.map(({ name, label, type = "text" }) => (
                            <div className="mb-3" key={name}>
                                <label htmlFor={name} className="form-label">{label}</label>
                                <input
                                    id={name}
                                    type={type}
                                    className={`form-control${errors[name] ? " is-invalid" : ""}`}
                                    {...register(name)}
                                />
                                {errors[name] && <div className="form-error">{errors[name].message}</div>}
                            </div>
                        ))}
                    </section>

                    <section className="checkout__panel">
                        <h2 className="h5 mb-3">Payment Method</h2>
                        <div className="row g-3">
                            {payments.map(({ id, title, text }) => (
                                <div className="col-sm-6" key={id}>
                                    <label className={`checkout__payment${payment === id ? " active" : ""}`}>
                                        <input
                                            type="radio"
                                            className="form-check-input"
                                            name="payment"
                                            checked={payment === id}
                                            onChange={() => setPayment(id)}
                                        />
                                        <span>
                                            <strong>{title}</strong>
                                            <small>{text}</small>
                                        </span>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="col-lg-4">
                    <aside className="summary-card">
                        <h2 className="h5 mb-3">Order Summary</h2>
                        {items.map(({ product, count, price }) => (
                            <div className="summary-card__row small" key={product._id}>
                                <span>{count} × {product.title}</span>
                                <span className="text-nowrap">{formatPrice(count * price)}</span>
                            </div>
                        ))}
                        <div className="summary-card__row summary-card__total">
                            <span>Total</span>
                            <span>{formatPrice(cart.data.data.totalCartPrice)}</span>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 mt-2" disabled={isSubmitting}>
                            {isSubmitting && <span className="spinner-border spinner-border-sm" />}
                            {payment === "cash" ? "Place Order" : "Continue to Payment"}
                        </button>
                    </aside>
                </div>
            </form>
        </div>
    );
};

export default Checkout;