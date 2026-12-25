const FilterGroup = ({ title, name, options, selected, onChange }) => (
    <fieldset className="shop__group">
        <legend>{title}</legend>
        {[{ _id: "", name: "All" }, ...options].map((option) => (
            <label className="form-check" key={option._id}>
                <input
                    type="radio"
                    className="form-check-input"
                    name={name}
                    checked={selected === option._id}
                    onChange={() => onChange(option._id)}
                />
                <span className="form-check-label">{option.name}</span>
            </label>
        ))}
    </fieldset>
);

const ShopFilters = ({ values, options, onChange, onClear }) => (
    <div className="shop__filters">
        <FilterGroup
            title="Category"
            name="category"
            options={options.categories}
            selected={values.category}
            onChange={(category) => onChange({ category, subcategory: "", brand: "" })}
        />

        {values.category && (
            <FilterGroup
                title="Subcategory"
                name="subcategory"
                options={options.subcategories}
                selected={values.subcategory}
                onChange={(subcategory) => onChange({ subcategory })}
            />
        )}

        <FilterGroup
            title="Brand"
            name="brand"
            options={options.brands}
            selected={values.brand}
            onChange={(brand) => onChange({ brand })}
        />

        <fieldset className="shop__group">
            <legend>Price (EGP)</legend>
            <div className="d-flex gap-2">
                <input
                    type="number"
                    min="0"
                    className="form-control"
                    placeholder="Min"
                    aria-label="Minimum price"
                    value={values.min}
                    onChange={(e) => onChange({ min: e.target.value })}
                />
                <input
                    type="number"
                    min="0"
                    className="form-control"
                    placeholder="Max"
                    aria-label="Maximum price"
                    value={values.max}
                    onChange={(e) => onChange({ max: e.target.value })}
                />
            </div>
        </fieldset>

        <button type="button" className="btn btn-secondary w-100" onClick={onClear}>
            Clear Filters
        </button>
    </div>
);

export default ShopFilters;