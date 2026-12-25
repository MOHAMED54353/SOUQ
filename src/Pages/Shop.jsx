import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Search, SearchX, SlidersHorizontal, WifiOff } from "lucide-react";
import ProductCard from "../Components/ProductCard";
import ShopFilters from "../Components/ShopFilters";
import { getAllProducts } from "../api/productService";
import { getErrorMessage } from "../api/api";
import "../Css/Shop.css";


const PER_PAGE = 12;
const finalPrice = (product) => product.priceAfterDiscount ?? product.price;
const SORTS = {
    featured: { label: "Featured" },
    newest: { label: "Newest", compare: (a, b) => new Date(b.createdAt) - new Date(a.createdAt) },
    "best-selling": { label: "Best Selling", compare: (a, b) => b.sold - a.sold },
    "price-asc": { label: "Price: Low to High", compare: (a, b) => finalPrice(a) - finalPrice(b) },
    "price-desc": { label: "Price: High to Low", compare: (a, b) => finalPrice(b) - finalPrice(a) },
    rating: { label: "Top Rated", compare: (a, b) => b.ratingsAverage - a.ratingsAverage },
};
const uniqueById = (list) =>
    [...new Map(list.filter(Boolean).map((item) => [item._id, item])).values()].sort((a, b) =>
        a.name.localeCompare(b.name)
    );
const Shop = ({ title = "Shop", defaultSort = "featured" }) => {
    const [params, setParams] = useSearchParams();
    const [showFilters, setShowFilters] = useState(false);
    const [searchInput, setSearchInput] = useState(params.get("q") ?? "");
    const { data: products = [], isPending, isError, error, refetch } = useQuery({
        queryKey: ["products"],
        queryFn: getAllProducts,
    });
    const values = {
        category: params.get("category") ?? "",
        subcategory: params.get("subcategory") ?? "",
        brand: params.get("brand") ?? "",
        min: params.get("min") ?? "",
        max: params.get("max") ?? "",
    };
    const keyword = params.get("q") ?? "";
    const sort = SORTS[params.get("sort")] ? params.get("sort") : defaultSort;
    const updateParams = (changes) => {
        const next = new URLSearchParams(params);
        if (!("page" in changes)) next.delete("page");
        Object.entries(changes).forEach(([key, value]) => {
            if (value) next.set(key, value);
            else next.delete(key);
        });
        setParams(next, { replace: true });
    };
    const handleSearch = (e) => {
        e.preventDefault();
        updateParams({ q: searchInput.trim() });
    };
    const clearSearch = () => {
        setSearchInput("");
        updateParams({ q: "" });
    };
    const inCategory = products.filter((p) => !values.category || p.category?._id === values.category);
    const options = {
        categories: uniqueById(products.map((p) => p.category)),
        subcategories: uniqueById(inCategory.flatMap((p) => p.subcategory ?? [])),
        brands: uniqueById(inCategory.map((p) => p.brand)),
    };
    const results = inCategory.filter(
        (p) =>
            (!values.subcategory || p.subcategory?.some((s) => s._id === values.subcategory)) &&
            (!values.brand || p.brand?._id === values.brand) &&
            (!values.min || finalPrice(p) >= Number(values.min)) &&
            (!values.max || finalPrice(p) <= Number(values.max)) &&
            p.title.toLowerCase().includes(keyword.toLowerCase())
    );
    if (SORTS[sort].compare) results.sort(SORTS[sort].compare);
    const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE));
    const page = Math.min(Math.max(Number(params.get("page")) || 1, 1), totalPages);
    const pageItems = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    const goToPage = (number) => {
        updateParams({ page: String(number) });
        window.scrollTo({ top: 0 });
    };
    const renderProducts = () => {
        if (isPending) {
            return (
                <div className="row row-cols-2 row-cols-md-3 g-2 g-md-4" aria-label="Loading products">
                    {Array.from({ length: 6 }, (_, i) => (
                        <div className="col" key={i}>
                            <div className="skeleton" style={{ aspectRatio: "3 / 4" }} />
                        </div>
                    ))}
                </div>
            );
        }
        if (isError) {
            return (
                <div className="empty-state">
                    <WifiOff size={48} />
                    <h2 className="h5">Couldn't load products</h2>
                    <p>{getErrorMessage(error)}</p>
                    <button type="button" className="btn btn-primary" onClick={() => refetch()}>
                        Try Again
                    </button>
                </div>
            );
        }
        if (pageItems.length === 0) {
            return (
                <div className="empty-state">
                    <SearchX size={48} />
                    <h2 className="h5">No products found</h2>
                    <p>Try changing or clearing the filters.</p>
                </div>
            );
        }
        return (
            <ul className="row row-cols-2 row-cols-md-3 g-2 g-md-4 list-unstyled mb-0">
                {pageItems.map((product) => (
                    <li className="col" key={product._id}>
                        <ProductCard product={product} />
                    </li>
                ))}
            </ul>
        );
    };
    return (
        <div className="shop">
            <div className="shop__header">
                <div className="container">
                    <h1>{title}</h1>
                    <p>{keyword ? `Results for "${keyword}"` : "Browse all our products"}</p>
                </div>
            </div>
            <div className="container py-4 py-lg-5">
                <form className="shop__search mb-4" onSubmit={handleSearch}>
                    <Search size={20} className="shop__search-icon" />
                    <input
                        type="search"
                        className="form-control"
                        placeholder="Search for products..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        aria-label="Search products"
                    />
                    {searchInput && (
                        <button
                            type="button"
                            className="shop__search-clear"
                            onClick={clearSearch}
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}
                    <button type="submit" className="btn btn-primary">
                        Search
                    </button>
                </form>
                <div className="row g-4">
                    <aside
                        className={`col-lg-3 ${showFilters ? "" : "d-none d-lg-block"}`}
                        aria-label="Filters"
                    >
                        <ShopFilters
                            values={values}
                            options={options}
                            onChange={updateParams}
                            onClear={() => {
                                setSearchInput("");
                                setParams({}, { replace: true });
                            }}
                        />
                    </aside>
                    <div className="col-lg-9">
                        <div className="shop__toolbar">
                            <button
                                type="button"
                                className="btn btn-secondary d-lg-none"
                                onClick={() => setShowFilters((current) => !current)}
                                aria-expanded={showFilters}
                            >
                                <SlidersHorizontal size={16} />
                                Filters
                            </button>
                            <span className="text-body-secondary">
                                {results.length} products
                            </span>
                            <select
                                className="form-select shop__sort"
                                value={sort}
                                onChange={(e) => updateParams({ sort: e.target.value })}
                                aria-label="Sort products"
                            >
                                {Object.entries(SORTS).map(([value, { label }]) => (
                                    <option value={value} key={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        {renderProducts()}
                        {totalPages > 1 && (
                            <nav className="mt-5" aria-label="Pagination">
                                <ul className="pagination justify-content-center flex-wrap">
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                                        <li
                                            className={`page-item${number === page ? " active" : ""}`}
                                            key={number}
                                        >
                                            <button
                                                type="button"
                                                className="page-link"
                                                onClick={() => goToPage(number)}
                                                aria-current={number === page ? "page" : undefined}
                                            >
                                                {number}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Shop;