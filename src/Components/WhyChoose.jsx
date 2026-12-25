import { CreditCard, LayoutGrid, Search, ShoppingBag } from "lucide-react";
import "../Css/WhyChoose.css";

const features = [
    { Icon: ShoppingBag, title: "Easy Shopping", text: "Add products to your cart and keep browsing." },
    { Icon: LayoutGrid, title: "Multiple Categories", text: "Fashion, electronics and more in one place." },
    { Icon: Search, title: "Easy Discovery", text: "Search and filter to find what you need." },
    { Icon: CreditCard, title: "Simple Checkout", text: "A few clear steps to place your order." },
];

const WhyChoose = () => {
    return (
        <section className="section section--soft why-choose" aria-labelledby="why-choose-title">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 id="why-choose-title">Why Choose SOUQ</h2>
                    <p className="text-body-secondary mb-0">Shopping made simple</p>
                </div>

                <ul className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 list-unstyled mb-0">
                    {features.map(({ Icon, title, text }) => (
                        <li className="col" key={title}>
                            <div className="why-choose__card">
                                <span className="why-choose__icon" aria-hidden="true">
                                    <Icon size={24} />
                                </span>
                                <h3 className="h6 mb-2">{title}</h3>
                                <p className="small text-body-secondary mb-0">{text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default WhyChoose;