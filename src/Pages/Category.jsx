import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { getCategories } from "../api/categoryService";
import { getAllProducts } from "../api/productService";
import { getErrorMessage } from "../api/api";
import "../Css/Shop.css";
import "../Css/Category.css";

const Category = () => {
    const categories = useQuery({ queryKey: ["categories"], queryFn: getCategories });
    const { data: products } = useQuery({ queryKey: ["products"], queryFn: getAllProducts });

    const renderContent = () => {
        if (categories.isPending) {
            return (
                <div className="page-loader">
                    <span className="spinner-border" role="status" aria-label="Loading categories" />
                </div>
            );
        }

        if (categories.isError) {
            return (
                <div className="empty-state">
                    <h2 className="h5">Couldn't load categories</h2>
                    <p>{getErrorMessage(categories.error)}</p>
                    <button type="button" className="btn btn-primary" onClick={() => categories.refetch()}>
                        Try Again
                    </button>
                </div>
            );
        }

        return (
            <ul className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4 list-unstyled mb-0">
                {categories.data.map((category) => {
                    const count = products?.filter((p) => p.category?._id === category._id).length;
                    const isEmpty = count === 0;

                    // Empty categories are not clickable
                    const Card = isEmpty ? "div" : Link;
                    const cardProps = isEmpty
                        ? { className: "category-box__main pe-none" }
                        : { className: "category-box__main", to: `/shop?category=${category._id}` };

                    return (
                        <li className="col" key={category._id}>
                            <article className="category-box">
                                <Card {...cardProps}>
                                    <img src={category.image} alt="" loading="lazy" />

                                    <div className="category-box__label">
                                        <div>
                                            <h2>{category.name}</h2>
                                            {count !== undefined && (
                                                <span>{isEmpty ? "Coming soon" : `${count} products`}</span>
                                            )}
                                        </div>
                                        {!isEmpty && (
                                            <span className="category-box__arrow" aria-hidden="true">
                                                <ArrowUpRight size={18} />
                                            </span>
                                        )}
                                    </div>
                                </Card>
                            </article>
                        </li>
                    );
                })}
            </ul>
        );
    };

    return (
        <>
            <div className="shop__header">
                <div className="container">
                    <h1>Categories</h1>
                    <p>Pick a category and start exploring</p>
                </div>
            </div>
            <div className="container py-4 py-lg-5">{renderContent()}</div>
        </>
    );
};

export default Category;