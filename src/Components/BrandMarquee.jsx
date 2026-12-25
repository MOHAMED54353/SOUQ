
import { useEffect, useState } from "react";
import axios from "axios";
import "../Css/BrandMarquee.css";
const API_URL = "https://ecommerce.routemisr.com/api/v1/brands";
const BrandList = ({ brands, isCopy = false }) => (
    <ul className="brand-marquee__track" aria-hidden={isCopy || undefined}>
        {brands.map((brand) => (
            <li className="brand-marquee__item" key={brand._id}>
                {brand.name}
            </li>
        ))}
    </ul>
);
const BrandMarquee = () => {
    const [brands, setBrands] = useState([]);
    useEffect(() => {
        const getBrands = async () => {
            try {
                const { data } = await axios.get(API_URL);
                setBrands(data.data);
            } catch (error) {
                console.error("Failed to fetch brands:", error);
            }
        };
        getBrands();
    }, []);
    if (!brands.length) return null;
    return (
        <section className="brand-marquee" aria-label="Available Brands">
            <BrandList brands={brands} />
            <BrandList brands={brands} isCopy />
        </section>
    );
};
export default BrandMarquee;
