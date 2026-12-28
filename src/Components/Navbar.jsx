import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ChevronDown, Heart, LogIn, LogOut, Menu, Package, Search, ShoppingBag, User, UserPlus, X } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { useCart, useWishlist } from "../hooks/useShopping";
import "../Css/Navbar.css";

const navLinks = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "Shop" },
    { to: "/categories", label: "Categories" },
    { to: "/new-arrivals", label: "New Arrivals" },
    { to: "/best-sellers", label: "Best Sellers" },
    { to: "/about", label: "About Us" },
    { to: "/contact", label: "Contact" },
];

const guestLinks = [
    { to: "/login", label: "Login", Icon: LogIn },
    { to: "/register", label: "Register", Icon: UserPlus },
];

const userLinks = [
    { to: "/profile", label: "My Profile", Icon: User },
    { to: "/orders", label: "My Orders", Icon: Package },
];

const iconClass = ({ isActive }) => `icon-btn${isActive ? " is-active" : ""}`;

const Navbar = () => {
    const [openPanel, setOpenPanel] = useState(null);
    const [query, setQuery] = useState("");
    const headerRef = useRef(null);
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { count: cartCount } = useCart();
    const { count: wishlistCount } = useWishlist();

    const accountLinks = user ? userLinks : guestLinks;
    const firstName = user?.name.split(" ")[0];
    const toggle = (panel) => setOpenPanel((current) => (current === panel ? null : panel));
    const close = () => setOpenPanel(null);

    useEffect(() => {
        const handleKey = (e) => e.key === "Escape" && setOpenPanel(null);
        const handlePointer = (e) => {
            if (!headerRef.current.contains(e.target)) setOpenPanel(null);
        };

        document.addEventListener("keydown", handleKey);
        document.addEventListener("pointerdown", handlePointer);
        return () => {
            document.removeEventListener("keydown", handleKey);
            document.removeEventListener("pointerdown", handlePointer);
        };
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        const term = query.trim();
        if (!term) return;
        navigate(`/search?q=${encodeURIComponent(term)}`);
        setQuery("");
        close();
    };

    const handleLogout = () => {
        logout();
        close();
        navigate("/");
        toast.success("Logged out successfully");
    };

    return (
        <header
            ref={headerRef}
            className="site-navbar navbar navbar-expand-xl"
            onClick={(e) => e.target.closest("a") && close()}
        >
            <div className="container">
                <Link to="/" className="navbar-brand">SOUQ</Link>

                <nav
                    id="main-menu"
                    aria-label="Main"
                    className={`collapse navbar-collapse order-3 order-xl-1 justify-content-center${openPanel === "menu" ? " show" : ""}`}
                >
                    <ul className="navbar-nav gap-xl-1 pt-3 pt-xl-0">
                        {navLinks.map(({ to, label }) => (
                            <li className="nav-item" key={to}>
                                <NavLink to={to} end={to === "/"} className="nav-link px-2 text-nowrap">
                                    {label}
                                </NavLink>
                            </li>
                        ))}

                        {accountLinks.map(({ to, label }) => (
                            <li className="nav-item d-sm-none" key={to}>
                                <NavLink to={to} className="nav-link px-2">{label}</NavLink>
                            </li>
                        ))}
                        {user && (
                            <li className="nav-item d-sm-none">
                                <button type="button" className="nav-link btn btn-link px-2" onClick={handleLogout}>
                                    Logout
                                </button>
                            </li>
                        )}
                    </ul>
                </nav>

                <div className="d-flex align-items-center gap-1 gap-md-2 ms-auto order-2">
                    <button
                        type="button"
                        className={`icon-btn${openPanel === "search" ? " is-active" : ""}`}
                        onClick={() => toggle("search")}
                        aria-label="Search"
                        aria-expanded={openPanel === "search"}
                    >
                        <Search size={18} />
                    </button>

                    <NavLink to="/wishlist" className={iconClass} aria-label={`Wishlist, ${wishlistCount} items`}>
                        <Heart size={18} />
                        {wishlistCount > 0 && <span className="icon-btn__count">{wishlistCount}</span>}
                    </NavLink>

                    <NavLink to="/cart" className={iconClass} aria-label={`Cart, ${cartCount} items`}>
                        <ShoppingBag size={18} />
                        {cartCount > 0 && <span className="icon-btn__count">{cartCount}</span>}
                    </NavLink>

                    <div className="position-relative d-none d-sm-block">
                        <button
                            type="button"
                            className={user ? "account-btn" : `icon-btn${openPanel === "account" ? " is-active" : ""}`}
                            onClick={() => toggle("account")}
                            aria-label="Account"
                            aria-expanded={openPanel === "account"}
                        >
                            {user ? (
                                <>
                                    <span className="account-btn__avatar">{firstName.charAt(0).toUpperCase()}</span>
                                    <span className="account-btn__name">Hi, {firstName}</span>
                                    <ChevronDown size={15} />
                                </>
                            ) : (
                                <User size={18} />
                            )}
                        </button>

                        {openPanel === "account" && (
                            <ul className="dropdown-menu dropdown-menu-end show mt-2 account-menu" data-bs-popper="static">
                                {user && (
                                    <li className="account-menu__head">
                                        <strong>{user.name}</strong>
                                        <span>{user.email}</span>
                                    </li>
                                )}
                                {accountLinks.map(({ to, label, Icon }) => (
                                    <li key={to}>
                                        <Link to={to} className="dropdown-item">
                                            <Icon size={17} />
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                                {user && (
                                    <li>
                                        <button type="button" className="dropdown-item" onClick={handleLogout}>
                                            <LogOut size={17} />
                                            Logout
                                        </button>
                                    </li>
                                )}
                            </ul>
                        )}
                    </div>

                    <button
                        type="button"
                        className="icon-btn d-xl-none"
                        onClick={() => toggle("menu")}
                        aria-label={openPanel === "menu" ? "Close menu" : "Open menu"}
                        aria-controls="main-menu"
                        aria-expanded={openPanel === "menu"}
                    >
                        {openPanel === "menu" ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {openPanel === "search" && (
                <div className="nav-search">
                    <form role="search" className="container d-flex gap-2" onSubmit={handleSearch}>
                        <div className="search-box flex-grow-1">
                            <Search size={18} />
                            <input
                                type="search"
                                className="form-control"
                                placeholder="Search products"
                                aria-label="Search products"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                autoFocus
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Search</button>
                    </form>
                </div>
            )}
        </header>
    );
};

export default Navbar;