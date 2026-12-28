import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { Heart, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import ProductCard from "../Components/ProductCard";
import Reviews from "../Components/Reviews";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../hooks/useShopping";
import { getErrorMessage } from "../api/api";
import { getAllProducts, getProduct } from "../api/productService";
import { addToCart, updateCartItem } from "../api/cartService";
import "../Css/ProductDetails.css";

const formatPrice = (value) => `${value.toLocaleString("en-US")} EGP`;

const ProductView = ({ product }) => {
    const { _id, title, description, price, priceAfterDiscount, brand, category } = product;
    const images = [...new Set([product.imageCover, ...(product.images ?? [])].filter(Boolean))];

    const { user } = useAuth();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { products: wishlist, toggle } = useWishlist();
    const [image, setImage] = useState(images[0]);
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);

    const isSaved = wishlist.some((item) => item._id === _id);
    const isSoldOut = product.quantity === 0;
    const hasDiscount = priceAfterDiscount && priceAfterDiscount < price;

    const requireLogin = (action) => {
        if (user) return action();
        toast.info("Please log in first");
        navigate("/login", { state: { from: `/products/${_id}` } });
    };

    const handleAdd = async () => {
        setIsAdding(true);
        try {
            const { data } = await addToCart(_id);
            // The API adds one at a time, so set the rest of the quantity after it
            if (quantity > 1) {
                const item = data.data.products.find((p) => (p.product._id ?? p.product) === _id);
                await updateCartItem({ productId: _id, count: item.count + quantity - 1 });
            }
            toast.success("Added to cart");
        } catch (error) {
            toast.error(getErrorMessage(error));
        } finally {
            queryClient.invalidateQueries({ queryKey: ["cart"] });
            setIsAdding(false);
        }
    };

    return (
        <div className="row g-4 g-lg-5">
            <div className="col-lg-6">
                <img src={image} alt={title} className="gallery__main" />
                {images.length > 1 && (
                    <div className="d-flex flex-wrap gap-2 mt-3">
                        {images.map((src, index) => (
                            <button
                                type="button"
                                key={src}
                                className={`gallery__thumb${src === image ? " active" : ""}`}
                                onClick={() => setImage(src)}
                                aria-label={`Show image ${index + 1}`}
                            >
                                <img src={src} alt="" />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="col-lg-6">
                <p className="text-body-secondary mb-2">
                    {category && <Link to={`/shop?category=${category._id}`}>{category.name}</Link>}
                    {brand && <> · <Link to={`/shop?brand=${brand._id}`}>{brand.name}</Link></>}
                </p>
                <h1 className="h2">{title}</h1>

                {product.ratingsAverage && (
                    <p className="rating">
                        <Star size={16} fill="currentColor" />
                        {product.ratingsAverage} ({product.ratingsQuantity} ratings)
                    </p>
                )}

                <div className="price details__price">
                    <span>{formatPrice(hasDiscount ? priceAfterDiscount : price)}</span>
                    {hasDiscount && <span className="price__old">{formatPrice(price)}</span>}
                </div>

                <p className="details__description">{description}</p>

                {isSoldOut && <p className="form-error">Out of stock</p>}

                <div className="d-flex align-items-center flex-wrap gap-3 mt-4">
                    <div className="quantity">
                        <button
                            type="button"
                            aria-label="Decrease quantity"
                            disabled={quantity <= 1}
                            onClick={() => setQuantity((q) => q - 1)}
                        >
                            <Minus size={15} />
                        </button>
                        <span>{quantity}</span>
                        <button
                            type="button"
                            aria-label="Increase quantity"
                            disabled={quantity >= product.quantity}
                            onClick={() => setQuantity((q) => q + 1)}
                        >
                            <Plus size={15} />
                        </button>
                    </div>

                    <button
                        type="button"
                        className="btn btn-primary btn-lg flex-grow-1"
                        disabled={isAdding || isSoldOut}
                        onClick={() => requireLogin(handleAdd)}
                    >
                        {isAdding ? <span className="spinner-border spinner-border-sm" /> : <ShoppingBag size={18} />}
                        Add to Cart
                    </button>

                    <button
                        type="button"
                        className={`icon-btn${isSaved ? " is-active" : ""}`}
                        aria-label="Wishlist"
                        aria-pressed={isSaved}
                        disabled={toggle.isPending}
                        onClick={() => requireLogin(() => toggle.mutate({ productId: _id, isSaved }))}
                    >
                        <Heart size={18} fill={isSaved ? "currentColor" : "none"} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const ProductDetails = () => {
    const { id } = useParams();
    const { data: product, isPending, isError, error } = useQuery({
        queryKey: ["product", id],
        queryFn: () => getProduct(id),
    });
    const { data: allProducts = [] } = useQuery({ queryKey: ["products"], queryFn: getAllProducts });

    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, [id]);

    if (isPending) {
        return (
            <div className="page-loader">
                <span className="spinner-border" role="status" aria-label="Loading product" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="empty-state">
                <h2 className="h5">Couldn't load this product</h2>
                <p>{getErrorMessage(error)}</p>
                <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
            </div>
        );
    }

    const related = allProducts
        .filter((p) => p._id !== id && p.category?._id === product.category?._id)
        .slice(0, 4);

    return (
        <div className="container py-4 py-lg-5">
            <ProductView product={product} key={id} />
            <Reviews productId={id} key={`reviews-${id}`} />

            {related.length > 0 && (
                <section aria-labelledby="related-title">
                    <h2 id="related-title" className="mb-4">You May Also Like</h2>
                    <ul className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-2 g-md-4 list-unstyled mb-0">
                        {related.map((item) => (
                            <li className="col" key={item._id}>
                                <ProductCard product={item} />
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
};

export default ProductDetails;