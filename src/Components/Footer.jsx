import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import "../Css/Footer.css";

const linkGroups = [
    {
        title: "Quick Links",
        links: [
            { label: "Home", to: "/" },
            { label: "About Us", to: "/about" },
            { label: "Contact", to: "/contact" },
        ],
    },
    {
        title: "Shopping",
        links: [
            { label: "Shop", to: "/shop" },
            { label: "Categories", to: "/categories" },
            { label: "New Arrivals", to: "/new-arrivals" },
            { label: "Best Sellers", to: "/best-sellers" },
        ],
    },
    {
        title: "My Account",
        links: [
            { label: "My Profile", to: "/profile" },
            { label: "My Orders", to: "/orders" },
            { label: "Wishlist", to: "/wishlist" },
            { label: "Cart", to: "/cart" },
        ],
    },
];

// Placeholders until the real contact details are available
const contacts = [
    { Icon: Mail, text: "Email address" },
    { Icon: Phone, text: "Phone number" },
    { Icon: MapPin, text: "Store address" },
];

const Footer = () => {
    return (
        <footer className="site-footer footer">
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-3">
                        <Link to="/" className="footer__logo">SOUQ</Link>
                        <p className="mb-0">
                            A marketplace that brings fashion, electronics and more together in one place.
                        </p>
                    </div>

                    {linkGroups.map(({ title, links }) => (
                        <nav className="col-6 col-md-3 col-lg-2" key={title} aria-label={title}>
                            <h6 className="footer__title">{title}</h6>
                            <ul className="list-unstyled mb-0">
                                {links.map(({ label, to }) => (
                                    <li key={to}>
                                        <Link to={to} className="footer__link">{label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    <div className="col-6 col-md-3 col-lg-3">
                        <h6 className="footer__title">Contact Us</h6>
                        <ul className="list-unstyled mb-0">
                            {contacts.map(({ Icon, text }) => (
                                <li className="d-flex align-items-center gap-2 py-1" key={text}>
                                    <Icon size={16} className="flex-shrink-0" />
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="site-footer__bottom text-center">
                    © {new Date().getFullYear()} SOUQ. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;