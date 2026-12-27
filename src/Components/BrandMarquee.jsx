import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAllProducts } from "../api/productService";
import "../Css/BrandMarquee.css";

// Only brands that have products
const getBrands = (products) => [
    ...new Map(products.filter((p) => p.brand).map((p) => [p.brand._id, p.brand])).values(),
];

const BrandList = ({ brands, isCopy = false }) => (
    <ul
        className="brand-marquee__track"
        aria-hidden={isCopy || undefined}
        style={{ animationDuration: `${Math.max(brands.length * 3, 30)}s` }}
    >
        {brands.map((brand) => (
            <li className="brand-marquee__item" key={brand._id}>
                <Link to={`/shop?brand=${brand._id}`} className="text-reset" tabIndex={isCopy ? -1 : undefined}>
                    {brand.name}
                </Link>
            </li>
        ))}
    </ul>
);

const BrandMarquee = () => {
    const { data: brands = [] } = useQuery({
        queryKey: ["products"],
        queryFn: getAllProducts,
        select: getBrands,
    });

    if (brands.length === 0) return null;

    return (
        <section className="brand-marquee" aria-label="Brands on SOUQ">
            {/* Two copies make the loop seamless */}
            <BrandList brands={brands} />
            <BrandList brands={brands} isCopy />
        </section>
    );
};

export default BrandMarquee;