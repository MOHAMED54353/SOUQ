
import { Link, Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import ProductCard from "../Components/ProductCard";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/api";
import { getWishlist } from "../api/wishlistService";
import "../Css/Shop.css";

const Wishlist = () => {
    const { user } = useAuth();

    const { data, isPending, isError, error, refetch } = useQuery({
        queryKey: ["wishlist", user?.email],
        queryFn: getWishlist,
        enabled: Boolean(user),
    });

    if (!user) return <Navigate to="/login" state={{ from: "/wishlist" }} replace />;

    if (isPending) {
        return (
            <div className="page-loader">
                <span className="spinner-border" role="status" aria-label="Loading wishlist" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="empty-state">
                <Heart size={48} />
                <h2 className="h5">Unable to load your wishlist</h2>
                <p>{getErrorMessage(error)}</p>
                <button className="btn btn-primary" onClick={() => refetch()}>
                    Try Again
                </button>
            </div>
        );
    }

    const products = data.data ?? [];

    return (
        <>
            <div className="shop__header">
                <div className="container">
                    <span className="text-uppercase small fw-semibold opacity-75">
                        Your Favorites
                    </span>
                    <h1>My Wishlist</h1>
                    <p>
                        Keep all your favorite products in one place and come back
                        whenever you're ready to shop.
                    </p>
                    <span className="wishlist-count">
                        <Heart size={16} />
                        {products.length} {products.length === 1 ? "Saved Product" : "Saved Products"}
                    </span>
                </div>
            </div>

            <div className="container py-4 py-lg-5">
                {products.length === 0 ? (
                    <div className="empty-state wishlist-empty">
                        <div className="wishlist-empty__icon">
                            <Heart size={42} />
                        </div>
                        <h2 className="h4">Your wishlist is waiting</h2>
                        <p>
                            You haven't saved any products yet. Explore our collection,
                            find something you love, and tap the heart to keep it here.
                        </p>
                        <div className="d-flex flex-wrap justify-content-center gap-2">
                            <Link to="/shop" className="btn btn-primary">
                                <ShoppingBag size={17} className="me-2" />
                                Explore Products
                            </Link>
                            <Link to="/cart" className="btn btn-outline-primary">
                                View My Cart
                                <ArrowRight size={17} className="ms-2" />
                            </Link>
                        </div>
                    </div>
                ) : (
                    <ul className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-2 g-md-4 list-unstyled mb-0">
                        {products.map((product) => (
                            <li className="col" key={product._id}>
                                <ProductCard product={product} />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
};

export default Wishlist;
