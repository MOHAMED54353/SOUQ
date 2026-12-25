import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { signin } from "../api/authService";
import { getErrorMessage } from "../api/api";
import { useAuth } from "../context/AuthContext";
import "../Css/Auth.css";

const schema = z.object({
    email: z.string().trim().pipe(z.email("Enter a valid email")),
    password: z.string().min(1, "Enter your password"),
});

const Login = () => {
    const { user, login } = useAuth();
    const location = useLocation();
    const [showPassword, setShowPassword] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schema) });
    if (user) return <Navigate to={location.state?.from ?? "/"} replace />;
    const onSubmit = async (values) => {
        try {
            const { data } = await signin(values);
            login(data);
            toast.success(`Welcome back, ${data.user.name}`);
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <div className="container auth-page">
            <div className="auth-card">
                <h1 className="h3 text-center">Welcome Back</h1>
                <p className="text-center text-body-secondary mb-4">Login to your SOUQ account</p>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            className={`form-control${errors.email ? " is-invalid" : ""}`}
                            {...register("email")}
                        />
                        {errors.email && <div className="form-error">{errors.email.message}</div>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <div className="position-relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                className={`form-control auth-password${errors.password ? " is-invalid" : ""}`}
                                {...register("password")}
                            />
                            <button
                                type="button"
                                className="auth-eye"
                                onClick={() => setShowPassword((current) => !current)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password && <div className="form-error">{errors.password.message}</div>}
                    </div>

                    <div className="text-end mb-3">
                        <Link to="/forgot-password" className="small">Forgot password?</Link>
                    </div>

                    <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
                        {isSubmitting && <span className="spinner-border spinner-border-sm" />}
                        {isSubmitting ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="text-center small mt-4 mb-0">
                    Don't have an account? <Link to="/register" className="fw-semibold">Register</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;