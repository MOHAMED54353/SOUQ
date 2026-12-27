import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const SimpleForm = ({ schema, fields, defaultValues, onSubmit, submitLabel }) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting, dirtyFields },
    } = useForm({ resolver: zodResolver(schema), defaultValues });

    return (
        <form onSubmit={handleSubmit((values) => onSubmit(values, dirtyFields, reset))} noValidate>
            <div className="row g-3">
                {fields.map(({ name, label, type = "text", half }) => (
                    <div className={half ? "col-md-6" : "col-12"} key={name}>
                        <label htmlFor={name} className="form-label">{label}</label>
                        <input
                            id={name}
                            type={type}
                            className={`form-control${errors[name] ? " is-invalid" : ""}`}
                            {...register(name)}
                        />
                        {errors[name] && <div className="form-error">{errors[name].message}</div>}
                    </div>
                ))}
            </div>

            <button type="submit" className="btn btn-primary mt-4" disabled={isSubmitting}>
                {isSubmitting && <span className="spinner-border spinner-border-sm" />}
                {submitLabel}
            </button>
        </form>
    );
};

export default SimpleForm;