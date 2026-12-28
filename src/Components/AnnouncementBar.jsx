import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Sparkles, TrendingUp } from "lucide-react";

const messages = [
    { icon: Sparkles, text: "Fresh finds, freshly landed — style starts here", link: "/new-arrivals", action: "Discover" },
    { icon: TrendingUp, text: "Loved by many, chosen for you", link: "/best-sellers", action: "Best sellers" },
    { icon: ShoppingBag, text: "Everything you love, all in one SOUQ", link: "/shop", action: "Shop now" },
];

function AnnouncementBar() {
    const [index, setIndex] = useState(0);
    const [visible, setVisible] = useState(true);
    const [paused, setPaused] = useState(false);
    const [closed, setClosed] = useState(false);

    useEffect(() => {
        if (paused || closed) return;

        let swap;
        const timer = setInterval(() => {
            setVisible(false);
            swap = setTimeout(() => {
                setIndex((current) => (current + 1) % messages.length);
                setVisible(true);
            }, 200);
        }, 4000);

        return () => {
            clearInterval(timer);
            clearTimeout(swap);
            setVisible(true);
        };
    }, [paused, closed]);

    if (closed) return null;

    const { icon: Icon, text, link, action } = messages[index];

    return (
        <div
            className="position-relative text-center small fw-medium py-2 px-5"
            style={{ background: "var(--primary)", color: "var(--text)" }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div className={`d-flex flex-wrap align-items-center justify-content-center gap-2 fade ${visible ? "show" : ""}`}>
                <Icon size={15} aria-hidden="true" />
                <span>{text}</span>
                <Link to={link} className="d-inline-flex align-items-center gap-1 text-reset fw-bold">
                    {action}
                    <ArrowRight size={14} aria-hidden="true" />
                </Link>
            </div>

            <button
                type="button"
                className="btn-close position-absolute top-50 end-0 translate-middle-y me-2"
                style={{ fontSize: "0.65rem" }}
                onClick={() => setClosed(true)}
                aria-label="Close announcement"
            />
        </div>
    );
}

export default AnnouncementBar;