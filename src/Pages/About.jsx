import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight, Heart, PackageCheck, Plus, Search } from "lucide-react";
import { getAllProducts } from "../api/productService";
import "../Css/About.css";

const principles = [
    { title: "Keep it simple", text: "Every page should be easy to understand the first time you see it." },
    { title: "Help you find it", text: "Categories, brands, search and filters exist to shorten the way to a product." },
    { title: "Show it clearly", text: "Images, prices and details come first, so you know what you're ordering." },
];

const steps = [
    { icon: Search, title: "Discover", text: "Search, filter and wander through categories and brands." },
    { icon: Heart, title: "Save", text: "Keep what you love in your wishlist until you're ready." },
    { icon: PackageCheck, title: "Order", text: "Check out with cash on delivery or pay online." },
];

const questions = [
    { q: "Do I need an account to browse?", a: "No. Browse freely, then sign in to use your cart and wishlist." },
    { q: "How can I pay?", a: "Choose cash on delivery or online payment at checkout." },
    { q: "Where can I find my orders?", a: "Open the account menu and go to My Orders." },
    { q: "What if I forget my password?", a: "Use “Forgot password” on the login page to get a reset code by email." },
];

const getCategories = (products) => {
    const map = new Map();

    products.forEach((product) => {
        const id = product.category?._id;
        if (!id) return;

        const item = map.get(id) ?? { id, name: product.category.name, image: product.imageCover, count: 0 };
        item.count += 1;
        map.set(id, item);
    });

    return [...map.values()].sort((a, b) => b.count - a.count);
};

function useInView() {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return [ref, inView];
}

function Reveal({ children }) {
    const [ref, inView] = useInView();

    return (
        <div ref={ref} className={`reveal ${inView ? "reveal--in" : ""}`}>
            {children}
        </div>
    );
}

function Stat({ value, label }) {
    const [ref, inView] = useInView();
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!inView) return;

        let frame;
        const start = performance.now();
        const tick = (now) => {
            const progress = Math.min(Math.max((now - start) / 1200, 0), 1);
            setCount(Math.round(value * progress));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [inView, value]);

    return (
        <div ref={ref} className="about__stat">
            <strong>{value ? `${count}+` : "—"}</strong>
            <span>{label}</span>
        </div>
    );
}

function CategoryTicker({ categories }) {
    if (!categories.length) return null;

    // repeated so the loop has no gap
    const half = Array.from({ length: 4 }, () => categories).flat();

    return (
        <div className="ticker" aria-hidden="true">
            <div className="ticker__track">
                {[...half, ...half].map((category, i) => (
                    <span key={i}>{category.name}</span>
                ))}
            </div>
        </div>
    );
}

function CategoryExplorer({ categories }) {
    const [active, setActive] = useState(0);
    const list = categories.slice(0, 5);
    const current = list[active] ?? list[0];

    if (!current) return null;

    return (
        <section className="explorer">
            <div>
                <h2>Wander the aisles</h2>
                <ul>
                    {list.map((category, i) => (
                        <li key={category.id}>
                            <button
                                type="button"
                                className={category.id === current.id ? "active" : ""}
                                onMouseEnter={() => setActive(i)}
                                onFocus={() => setActive(i)}
                                onClick={() => setActive(i)}
                            >
                                {category.name}
                                <sup>{category.count}</sup>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <Link to={`/shop?category=${current.id}`} className="explorer__frame">
                <img key={current.id} src={current.image} alt={current.name} />
                <span>
                    Shop {current.name} <ArrowUpRight size={18} aria-hidden="true" />
                </span>
            </Link>
        </section>
    );
}

const About = () => {
    const { data: products = [] } = useQuery({ queryKey: ["products"], queryFn: getAllProducts });

    const categories = getCategories(products);
    const brands = new Set(products.map((p) => p.brand?._id).filter(Boolean)).size;

    // one product from each category, up to three
    const showcase = [...new Map(products.map((p) => [p.category?._id, p])).values()].slice(0, 3);

    return (
        <article className="about">
            <header className="container about__hero">
                <div>
                    <p className="about__kicker">About SOUQ</p>
                    <h1>
                        A souq is where <em>everything</em> meets. We built ours to feel calm.
                    </h1>
                    <p className="about__lead">
                        Fashion, electronics and more, gathered in one place and arranged so you can
                        actually enjoy looking.
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                        <Link to="/shop" className="btn btn-primary">Start exploring</Link>
                        <Link to="/categories" className="btn btn-secondary">Browse categories</Link>
                    </div>
                </div>

                <div className="about__arches">
                    {[0, 1, 2].map((i) => (
                        <div className="about__arch" key={showcase[i]?._id ?? i}>
                            {showcase[i] && (
                                <Link to={`/products/${showcase[i]._id}`}>
                                    <img src={showcase[i].imageCover} alt={showcase[i].title} />
                                </Link>
                            )}
                        </div>
                    ))}
                </div>
            </header>

            <section className="about__stats">
                <div className="container about__stats-grid">
                    <Stat value={products.length} label="Products" />
                    <Stat value={brands} label="Brands" />
                    <Stat value={categories.length} label="Categories" />
                </div>
            </section>

            <CategoryTicker categories={categories} />

            <div className="container">
                <Reveal>
                    <section className="about__row">
                        <h2>The idea</h2>
                        <div className="about__story">
                            <p>
                                A traditional souq gathers many sellers and many goods in one place.
                                SOUQ takes that idea online.
                            </p>
                            <p>
                                What we leave out is the noise. You browse at your own pace, save what
                                you like and order when you're ready.
                            </p>
                        </div>
                    </section>
                </Reveal>

                <Reveal>
                    <section className="about__journey">
                        <h2>Three steps, no rush</h2>
                        <ol>
                            {steps.map(({ icon: Icon, title, text }) => (
                                <li key={title}>
                                    <span className="about__icon">
                                        <Icon size={26} aria-hidden="true" />
                                    </span>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </li>
                            ))}
                        </ol>
                    </section>
                </Reveal>

                <Reveal>
                    <CategoryExplorer categories={categories} />
                </Reveal>

                <Reveal>
                    <section className="about__row">
                        <h2>What we care about</h2>
                        <ol className="about__list">
                            {principles.map(({ title, text }) => (
                                <li key={title}>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </li>
                            ))}
                        </ol>
                    </section>
                </Reveal>

                <Reveal>
                    <section className="faq">
                        <h2>Good to know</h2>
                        <div>
                            {questions.map(({ q, a }) => (
                                <details key={q} name="faq">
                                    <summary>
                                        {q}
                                        <Plus size={20} aria-hidden="true" />
                                    </summary>
                                    <p>{a}</p>
                                </details>
                            ))}
                        </div>
                    </section>
                </Reveal>

                <Reveal>
                    <footer className="about__end">
                        <p>Your next favorite is waiting.</p>
                        <Link to="/shop">
                            Step into the souq <ArrowRight aria-hidden="true" />
                        </Link>
                    </footer>
                </Reveal>
            </div>
        </article>
    );
};

export default About;