import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "./ProductCard";
import { getAllProducts } from "../api/productService";
import "../Css/FeaturedProducts.css";

const getTopRated = (products) =>
    [...products]
        .sort((a, b) => b.ratingsAverage - a.ratingsAverage || b.ratingsQuantity - a.ratingsQuantity)
        .slice(0, 4);

const FeaturedProducts = () => {
    const { data: products = [], isPending, isError, refetch } = useQuery({
        queryKey: ["products"],
        queryFn: getAllProducts,
        select: getTopRated,
    });

    return (
        <section className="section section--soft featured-products" aria-labelledby="featured-title">
            <div className="container">
                <div className="section-head">
                    <div>
                        <h2 id="featured-title">Featured Products</h2>
                        <p>Our top rated products</p>
                    </div>
                    <Link to="/shop" className="btn btn-secondary btn-sm">View All</Link>
                </div>

                {isError ? (
                    <div className="empty-state">
                        <p>Couldn't load products.</p>
                        <button type="button" className="btn btn-primary" onClick={() => refetch()}>
                            Try Again
                        </button>
                    </div>
                ) : (
                    <ul className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-2 g-md-4 list-unstyled mb-0">
                        {isPending
                            ? Array.from({ length: 4 }, (_, i) => (
                                <li className="col" key={i}>
                                    <div className="skeleton" style={{ aspectRatio: "3 / 4" }} />
                                </li>
                            ))
                            : products.map((product) => (
                                <li className="col" key={product._id}>
                                    <ProductCard product={product} />
                                </li>
                            ))}
                    </ul>
                )}
            </div>
        </section>
    );
};

export default FeaturedProducts;