import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "../Css/PromoBanner.css";

const PromoBanner = () => {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <section className="section" aria-labelledby="promo-title">
            <div className="container">
                <div className="promo-banner">
                    <div className="promo-banner__content">
                        <span className="badge-discount">Discover SOUQ</span>
                        <h2 id="promo-title">Style and tech, one cart</h2>
                        <p>Browse fashion and electronics together and check out in a few simple steps.</p>

                        <Link to="/shop" className="btn promo-banner__btn">
                            Start Shopping
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    {!imageFailed && (
                        <img
                            className="promo-banner__image"
                            src="/promo.png"
                            alt=""
                            loading="lazy"
                            onError={() => setImageFailed(true)}
                        />
                    )}
                </div>
            </div>
        </section>
    );
};

export default PromoBanner;