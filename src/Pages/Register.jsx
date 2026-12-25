import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { signup } from "../api/authService";
import { getErrorMessage } from "../api/api";
import "../Css/Auth.css";

const schema = z
    .object({
        name: z.string().trim().min(3, "Name must be at least 3 characters"),
        email: z.string().trim().pipe(z.email("Enter a valid email")),
        phone: z.string().regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
        password: z
            .string()
            .min(6, "Password must be at least 6 characters")
            .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
            .regex(/[!@#$%^&*(),.?":{}|<>_\-+=]/, "Password must contain at least one special character"),
        rePassword: z.string().min(1, "Confirm your password"),
    })
    .refine((data) => data.password === data.rePassword, {
        message: "Passwords do not match",
        path: ["rePassword"],
    });

const fields = [
    { name: "name", label: "Full Name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
    { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
    { name: "rePassword", label: "Confirm Password", type: "password", autoComplete: "new-password" },
];

const Register = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schema) });

    const onSubmit = async (values) => {
        try {
            await signup(values);
            toast.success("Account created, you can log in now");
            navigate("/login");
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <div className="container auth-page">
            <div className="auth-card">
                <h1 className="h3 text-center">Create Account</h1>
                <p className="text-center text-body-secondary mb-4">Join SOUQ and start shopping</p>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    {fields.map(({ name, label, type, autoComplete }) => {
                        const isPassword = type === "password";

                        return (
                            <div className="mb-3" key={name}>
                                <label htmlFor={name} className="form-label">{label}</label>

                                <div className="position-relative">
                                    <input
                                        id={name}
                                        type={isPassword && showPassword ? "text" : type}
                                        autoComplete={autoComplete}
                                        className={`form-control${errors[name] ? " is-invalid" : ""}${isPassword ? " auth-password" : ""}`}
                                        aria-invalid={Boolean(errors[name])}
                                        {...register(name)}
                                    />

                                    {isPassword && (
                                        <button
                                            type="button"
                                            className="auth-eye"
                                            onClick={() => setShowPassword((current) => !current)}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    )}
                                </div>

                                {errors[name] && <div className="form-error">{errors[name].message}</div>}
                            </div>
                        );
                    })}

                    <button type="submit" className="btn btn-primary w-100 mt-2" disabled={isSubmitting}>
                        {isSubmitting && <span className="spinner-border spinner-border-sm" />}
                        {isSubmitting ? "Creating account..." : "Create Account"}
                    </button>
                </form>

                <p className="text-center small mt-4 mb-0">
                    Already have an account? <Link to="/login" className="fw-semibold">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;