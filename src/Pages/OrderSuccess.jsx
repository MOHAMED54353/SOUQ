import { Link, Navigate, useLocation } from "react-router-dom";
import { CircleCheck } from "lucide-react";

const OrderSuccess = () => {
    const order = useLocation().state?.order;

    if (!order) return <Navigate to="/orders" replace />;

    return (
        <div className="empty-state">
            <CircleCheck size={72} />
            <h1 className="h3">Order placed successfully</h1>
            <p>
                Order #{order.id ?? order._id}
                <br />
                Total: {order.totalOrderPrice?.toLocaleString("en-US")} EGP
            </p>
            <div className="d-flex justify-content-center flex-wrap gap-3">
                <Link to="/orders" className="btn btn-primary">My Orders</Link>
                <Link to="/shop" className="btn btn-secondary">Continue Shopping</Link>
            </div>
        </div>
    );
};

export default OrderSuccess;