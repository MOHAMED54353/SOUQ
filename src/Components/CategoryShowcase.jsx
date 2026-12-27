import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAllProducts } from "../api/productService";
import "../Css/CategoryShowcase.css";

const localImages = {
    "Men's Fashion": "/mens-fashion.png",
    "Women's Fashion": "/womens-fashion.webp",
    Electronics: "/electronics.webp",
};

const getTopCategories = (products) => {
    const map = new Map();
    products.forEach(({ category }) => {
        if (!category) return;
        const count = map.get(category._id)?.count ?? 0;
        map.set(category._id, { ...category, count: count + 1 });
    });
    return [...map.values()].sort((a, b) => b.count - a.count).slice(0, 4);
};

const CategoryShowcase = () => {
    const { data: categories = [] } = useQuery({
        queryKey: ["products"],
        queryFn: getAllProducts,
        select: getTopCategories,
    });

    if (categories.length === 0) return null;

    return (
        <section className="section category-showcase" aria-labelledby="category-showcase-title">
            <div className="container">
                <div className="section-head">
                    <div>
                        <h2 id="category-showcase-title">Shop by Category</h2>
                        <p>Find what you need, faster</p>
                    </div>
                    <Link to="/categories" className="btn btn-secondary btn-sm">View All</Link>
                </div>

                <ul className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-lg-4 justify-content-center list-unstyled mb-0">
                    {categories.map((category) => (
                        <li className="col" key={category._id}>
                            <Link to={`/shop?category=${category._id}`} className="category-card">
                                <div className="category-showcase__media">
                                    <img src={localImages[category.name] ?? category.image} alt="" loading="lazy" />
                                </div>
                                <span>{category.name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default CategoryShowcase;