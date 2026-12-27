import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAllProducts } from "../api/productService";
import "../Css/About.css";

const principles = [
    { title: "Keep it simple", text: "Every page should be easy to understand the first time you see it." },
    { title: "Help you find it", text: "Categories, brands, search and filters exist to shorten the way to a product." },
    { title: "Show it clearly", text: "Images, prices and details come first, so you know what you're ordering." },
];

const About = () => {
    const { data: products = [] } = useQuery({ queryKey: ["products"], queryFn: getAllProducts });
    const brands = new Set(products.map((p) => p.brand?._id).filter(Boolean)).size;

    return (
        <article className="about">
            <div className="container">
                <header className="about__intro">
                    <p className="about__kicker">About SOUQ</p>
                    <h1>
                        A souq is where <em>everything</em> meets. We built ours to feel calm.
                    </h1>
                </header>

                <section className="about__row">
                    <h2>The idea</h2>
                    <div className="about__story">
                        <p>
                            A traditional souq gathers many sellers and many goods in one place. SOUQ takes
                            that idea online: fashion, electronics and more, side by side.
                        </p>
                        <p>
                            What we leave out is the noise. You browse at your own pace, save what you like
                            and order when you're ready.
                        </p>
                        {products.length > 0 && (
                            <p className="about__fact">
                                Today you can explore <strong>{products.length} products</strong> from{" "}
                                <strong>{brands} brands</strong>.
                            </p>
                        )}
                    </div>
                </section>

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

                <footer className="about__end">
                    <Link to="/shop">Step into the souq →</Link>
                </footer>
            </div>
        </article>
    );
};

export default About;