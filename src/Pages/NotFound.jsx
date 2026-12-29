import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Search, ShoppingBag } from "lucide-react";

const links = [
    { label: "New Arrivals", to: "/new-arrivals" },
    { label: "Best Sellers", to: "/best-sellers" },
    { label: "Categories", to: "/categories" },
];

function NotFound() {
    const navigate = useNavigate();

    return (
        <section className="section">
            <div className="container text-center py-5">
                <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
                    style={{ width: 88, height: 88, background: "var(--primary-soft)", color: "var(--secondary)" }}
                >
                    <Search size={36} aria-hidden="true" />
                </div>

                <p className="display-1 fw-bold mb-0" style={{ color: "var(--secondary)" }}>404</p>
                <h1 className="h3 mb-2">This aisle is empty</h1>
                <p className="mx-auto mb-4" style={{ maxWidth: 420, color: "var(--muted)" }}>
                    The page you are looking for has moved or never existed.
                </p>

                <div className="d-flex flex-wrap justify-content-center gap-3">
                    <Link to="/shop" className="btn btn-primary d-inline-flex align-items-center gap-2">
                        <ShoppingBag size={18} aria-hidden="true" />
                        Continue shopping
                    </Link>
                    <button
                        type="button"
                        className="btn btn-secondary d-inline-flex align-items-center gap-2"
                        onClick={() => navigate(-1)}
                    >
                        <ArrowLeft size={18} aria-hidden="true" />
                        Go back
                    </button>
                </div>

                <div className="d-flex flex-wrap justify-content-center gap-4 mt-5 small">
                    {links.map((link) => (
                        <Link key={link.to} to={link.to} className="text-reset fw-semibold">
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default NotFound;