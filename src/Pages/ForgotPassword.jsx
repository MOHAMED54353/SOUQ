import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { z } from "zod";
import { getErrorMessage } from "../api/api";
import { forgotPassword, resetPassword, verifyResetCode } from "../api/passwordService";

const emailSchema = z.object({
    email: z.string().trim().pipe(z.email("Enter a valid email")),
});

const codeSchema = z.object({
    resetCode: z.string().trim().regex(/^\d+$/, "Enter the code from your email"),
});

const passwordSchema = z
    .object({
        newPassword: z.string().min(6, "At least 6 characters"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

function StepForm({ schema, fields, button, onSubmit }) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schema) });

    const submit = async (values) => {
        try {
            await onSubmit(values);
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <form onSubmit={handleSubmit(submit)} noValidate>
            {fields.map(({ name, label, ...input }) => (
                <div className="mb-3" key={name}>
                    <label htmlFor={name} className="form-label">{label}</label>
                    <input id={name} className="form-control" {...input} {...register(name)} />
                    {errors[name] && <p className="form-error">{errors[name].message}</p>}
                </div>
            ))}

            <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
                {isSubmitting ? "Please wait..." : button}
            </button>
        </form>
    );
}

function ForgotPassword() {
    const [step, setStep] = useState("email");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const steps = {
        email: {
            title: "Forgot password?",
            text: "Enter your email and we will send you a reset code.",
            schema: emailSchema,
            fields: [{ name: "email", label: "Email", type: "email", autoComplete: "email" }],
            button: "Send code",
            onSubmit: async (values) => {
                await forgotPassword(values.email);
                setEmail(values.email);
                setStep("code");
                toast.success("Check your email for the code");
            },
        },
        code: {
            title: "Check your email",
            text: `Enter the code sent to ${email}`,
            schema: codeSchema,
            fields: [{ name: "resetCode", label: "Reset code", inputMode: "numeric", autoComplete: "one-time-code" }],
            button: "Verify code",
            onSubmit: async (values) => {
                await verifyResetCode(values.resetCode);
                setStep("password");
            },
        },
        password: {
            title: "New password",
            text: "Choose a new password for your account.",
            schema: passwordSchema,
            fields: [
                { name: "newPassword", label: "New password", type: "password", autoComplete: "new-password" },
                { name: "confirmPassword", label: "Confirm password", type: "password", autoComplete: "new-password" },
            ],
            button: "Reset password",
            onSubmit: async (values) => {
                await resetPassword(email, values.newPassword);
                toast.success("Password updated, please log in");
                navigate("/login", { replace: true });
            },
        },
    };

    const current = steps[step];

    return (
        <section className="section">
            <div className="container">
                <div className="auth-card mx-auto" style={{ maxWidth: "440px" }}>
                    <h1 className="h3 text-center">{current.title}</h1>
                    <p className="text-center mb-4" style={{ color: "var(--muted)" }}>
                        {current.text}
                    </p>

                    <StepForm
                        key={step}
                        schema={current.schema}
                        fields={current.fields}
                        button={current.button}
                        onSubmit={current.onSubmit}
                    />

                    {step === "code" && (
                        <button
                            type="button"
                            className="btn btn-link w-100 mt-2 text-reset"
                            onClick={() => setStep("email")}
                        >
                            Change email or resend code
                        </button>
                    )}

                    <p className="text-center mt-3 mb-0">
                        <Link to="/login" className="text-reset">Back to login</Link>
                    </p>
                </div>
            </div>
        </section>
    );
}

export default ForgotPassword;