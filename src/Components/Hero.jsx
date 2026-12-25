import { useState } from "react";
import { Link } from "react-router-dom";
import { CreditCard, LayoutGrid, Search, ShoppingBag } from "lucide-react";
import "../Css/Hero.css";

const hero = {
    eyebrow: "YOUR EVERYDAY MARKETPLACE",
    text: "Fashion, electronics and more from brands you know. One cart, one simple checkout.",
    badge: "Explore What's New",
    image: "/heroImage.jpg",
    imageAlt: "A selection of fashion and electronics products",
};

const features = [
    { Icon: ShoppingBag, title: "Easy Shopping", text: "Add to cart in one click" },
    { Icon: LayoutGrid, title: "Multiple Categories", text: "Fashion, electronics and more" },
    { Icon: Search, title: "Easy Discovery", text: "Search and filter products" },
    { Icon: CreditCard, title: "Simple Checkout", text: "A few clear steps to order" },
];

const Hero = () => {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <>
            <section className="hero-home" aria-labelledby="hero-title">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <p className="hero-home__eyebrow">{hero.eyebrow}</p>
                            <h1 id="hero-title" className="hero-home__title">
                                <span>Everything you </span>
                                <span><em>love</em>, all in </span>
                                <span>one place</span>
                            </h1>
                            <p className="hero-home__text">{hero.text}</p>

                            <div className="d-flex flex-column flex-sm-row gap-3">
                                <Link to="/shop" className="btn btn-primary btn-lg">Shop Now</Link>
                                <Link to="/categories" className="btn btn-secondary btn-lg">
                                    Explore Categories
                                </Link>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="hero-home__frame">
                                <div className="hero-home__media">
                                    {!imageFailed && (
                                        <img
                                            src={hero.image}
                                            alt={hero.imageAlt}
                                            onError={() => setImageFailed(true)}
                                        />
                                    )}
                                </div>
                                <Link to="/new-arrivals" className="hero-home__badge">
                                    {hero.badge}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section--soft border-bottom py-4" aria-label="Why choose SOUQ">
                <div className="container">
                    <ul className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 list-unstyled mb-0">
                        {features.map(({ Icon, title, text }) => (
                            <li className="col d-flex align-items-center gap-3" key={title}>
                                <span className="icon-btn" style={{ cursor: "default" }} aria-hidden="true">
                                    <Icon size={18} />
                                </span>
                                <div>
                                    <h2 className="h6 mb-1">{title}</h2>
                                    <p className="small text-body-secondary mb-0">{text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    );
};

export default Hero;