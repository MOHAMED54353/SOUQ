import { useState } from "react";
import { Link } from "react-router-dom";
import { Image } from "lucide-react";
import "../Css/CategoryShowcase.css";

const categories = [
    { _id: "mens-fashion", name: "Men's Fashion", image: "/mens-fashion.png" },
    { _id: "womens-fashion", name: "Women's Fashion", image: "/womens-fashion.webp" },
    { _id: "electronics", name: "Electronics", image: "/electronics.webp" },
];
const CategoryItem = ({ category }) => {
    const [imageFailed, setImageFailed] = useState(false);
    return (
        <Link to={`/categories/${category._id}`} className="category-card">
            {imageFailed ? (
                <div className="category-showcase__placeholder" aria-hidden="true">
                    <Image size={32} />
                </div>
            ) : (
                <img
                    src={category.image}
                    alt=""
                    loading="lazy"
                    onError={() => setImageFailed(true)}
                />
            )}
            <span>{category.name}</span>
        </Link>
    );
};
const CategoryShowcase = () => {
    return (
        <section className="section" aria-labelledby="category-showcase-title">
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
                            <CategoryItem category={category} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};
export default CategoryShowcase;