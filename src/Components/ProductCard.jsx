import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Heart, Image, ShoppingBag, Star } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { useCart, useWishlist } from "../hooks/useShopping";
import "../Css/ProductCard.css";

const formatPrice = (value) => `${value.toLocaleString("en-US")} EGP`;

const ProductCard = ({ product }) => {
    const { _id, title, imageCover, price, priceAfterDiscount, brand, ratingsAverage } = product;

    const [imageFailed, setImageFailed] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const { products: wishlist, toggle } = useWishlist();
    const { add } = useCart();

    const isWishlisted = wishlist.some((item) => item._id === _id);
    const hasDiscount = priceAfterDiscount && priceAfterDiscount < price;
    const discount = hasDiscount ? Math.round((1 - priceAfterDiscount / price) * 100) : 0;

    // Guests are sent to login first, then back to this page
    const requireLogin = (action) => {
        if (user) return action();
        toast.info("Please log in first");
        navigate("/login", { state: { from: location.pathname + location.search } });
    };

    return (
        <article className="product-card">
            <Link to={`/products/${_id}`} className="product-card__media" tabIndex={-1} aria-hidden="true">
                {imageFailed ? (
                    <span className="product-card__placeholder">
                        <Image size={36} />
                    </span>
                ) : (
                    <img src={imageCover} alt="" loading="lazy" onError={() => setImageFailed(true)} />
                )}
            </Link>

            {hasDiscount && <span className="badge-discount product-card__badge">-{discount}%</span>}

            <button
                type="button"
                className={`icon-btn product-card__wishlist${isWishlisted ? " is-active" : ""}`}
                onClick={() => requireLogin(() => toggle.mutate({ productId: _id, isSaved: isWishlisted }))}
                disabled={toggle.isPending}
                aria-label={`Wishlist ${title}`}
                aria-pressed={isWishlisted}
            >
                <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
            </button>

            <div className="product-card__body">
                <div className="product-card__meta">
                    <span className="product-card__brand">{brand?.name}</span>
                    {ratingsAverage && (
                        <span className="rating">
                            <Star size={13} fill="currentColor" />
                            {ratingsAverage}
                        </span>
                    )}
                </div>

                <h3 className="product-card__title">
                    <Link to={`/products/${_id}`}>{title}</Link>
                </h3>

                <div className="product-card__footer">
                    <div className="price">
                        <span>{formatPrice(hasDiscount ? priceAfterDiscount : price)}</span>
                        {hasDiscount && <span className="price__old">{formatPrice(price)}</span>}
                    </div>

                    <button
                        type="button"
                        className="product-card__cart"
                        onClick={() => requireLogin(() => add.mutate(_id))}
                        disabled={add.isPending}
                        aria-label={`Add ${title} to cart`}
                    >
                        {add.isPending ? (
                            <span className="spinner-border spinner-border-sm" />
                        ) : (
                            <ShoppingBag size={18} />
                        )}
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ProductCard;