import { useRef } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { getAllProducts } from "../api/productService";
import "swiper/css";
import "../Css/NewArrivals.css";

// Newest first
const getNewest = (products) =>
    [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8);

const NewArrivals = () => {
    const swiperRef = useRef(null);
    const { data: products = [] } = useQuery({
        queryKey: ["products"],
        queryFn: getAllProducts,
        select: getNewest,
    });

    // The section stays hidden until the products arrive
    if (products.length === 0) return null;

    return (
        <section className="section new-arrivals" aria-labelledby="new-arrivals-title">
            <div className="container">
                <div className="section-head">
                    <div>
                        <h2 id="new-arrivals-title">New Arrivals</h2>
                        <p>The latest additions to SOUQ</p>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <Link to="/new-arrivals" className="btn btn-secondary btn-sm">View All</Link>
                        <button
                            type="button"
                            className="icon-btn"
                            onClick={() => swiperRef.current?.slidePrev()}
                            aria-label="Previous products"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            type="button"
                            className="icon-btn"
                            onClick={() => swiperRef.current?.slideNext()}
                            aria-label="Next products"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                <Swiper
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                    rewind
                    slidesPerView={1.3}
                    spaceBetween={12}
                    breakpoints={{
                        576: { slidesPerView: 2.2, spaceBetween: 16 },
                        768: { slidesPerView: 3, spaceBetween: 20 },
                        1200: { slidesPerView: 4, spaceBetween: 24 },
                    }}
                >
                    {products.map((product) => (
                        <SwiperSlide key={product._id}>
                            <ProductCard product={product} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default NewArrivals;