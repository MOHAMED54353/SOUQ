import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Tag } from "lucide-react";
import ProductCard from "./ProductCard";
import { getAllProducts } from "../api/productService";
import "../Css/SpecialOffers.css";

const discountOf = ({ price, priceAfterDiscount }) => 1 - priceAfterDiscount / price;
const getOffers = (products) =>
    products
        .filter(({ price, priceAfterDiscount }) => priceAfterDiscount && priceAfterDiscount < price)
        .sort((a, b) => discountOf(b) - discountOf(a))
        .slice(0, 3);

const SpecialOffers = () => {
    const { data: offers = [] } = useQuery({
        queryKey: ["products"],
        queryFn: getAllProducts,
        select: getOffers,
    });

    if (offers.length === 0) return null;

    return (
        <section className="section special-offers" aria-labelledby="offers-title">
            <div className="container">
                <div className="row g-4 align-items-stretch">
                    <div className="col-lg-3">
                        <div className="special-offers__panel">
                            <span className="special-offers__icon" aria-hidden="true">
                                <Tag size={24} />
                            </span>
                            <h2 id="offers-title">Special Offers</h2>
                            <p>Selected products at a lower price.</p>
                            <Link to="/shop" className="btn btn-secondary">
                                Shop All
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-9">
                        <ul className="row row-cols-2 row-cols-md-3 g-2 g-md-4 list-unstyled mb-0">
                            {offers.map((product) => (
                                <li className="col" key={product._id}>
                                    <ProductCard product={product} />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SpecialOffers;