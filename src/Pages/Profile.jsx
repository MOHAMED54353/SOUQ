import { useState } from "react";
import { Navigate } from "react-router-dom";
import { z } from "zod";
import { toast } from "react-toastify";
import { KeyRound, LogOut, MapPin, User } from "lucide-react";
import SimpleForm from "../Components/SimpleForm";
import AddressBook from "../Components/AddressBook";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/api";
import { changePassword, updateMe } from "../api/userService";
import "../Css/Profile.css";

const infoSchema = z.object({
    name: z.string().trim().min(3, "Name must be at least 3 characters"),
    email: z.string().trim().pipe(z.email("Enter a valid email")),
    phone: z.union([z.literal(""), z.string().regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number")]),
});

const passwordSchema = z
    .object({
        currentPassword: z.string().min(1, "Enter your current password"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        rePassword: z.string().min(1, "Confirm your password"),
    })
    .refine((data) => data.password === data.rePassword, {
        message: "Passwords do not match",
        path: ["rePassword"],
    });

const infoFields = [
    { name: "name", label: "Full Name" },
    { name: "email", label: "Email", type: "email", half: true },
    { name: "phone", label: "New Phone (optional)", type: "tel", half: true },
];

const passwordFields = [
    { name: "currentPassword", label: "Current Password", type: "password" },
    { name: "password", label: "New Password", type: "password", half: true },
    { name: "rePassword", label: "Confirm Password", type: "password", half: true },
];

const tabs = [
    { id: "info", label: "My Info", Icon: User },
    { id: "addresses", label: "Addresses", Icon: MapPin },
    { id: "password", label: "Password", Icon: KeyRound },
];

const Profile = () => {
    const { user, login, logout } = useAuth();
    const [tab, setTab] = useState("info");

    if (!user) return <Navigate to="/login" state={{ from: "/profile" }} replace />;

    const handleInfo = async (values, dirtyFields, reset) => {
        // Send only what changed, so the API doesn't reject your own email
        const changes = Object.fromEntries(Object.keys(dirtyFields).map((key) => [key, values[key]]));
        if (changes.phone === "") delete changes.phone;
        if (Object.keys(changes).length === 0) return toast.info("Nothing to update");

        try {
            const { data } = await updateMe(changes);
            login({ token: localStorage.getItem("token"), user: data.user });
            reset(values);
            toast.success("Profile updated");
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    const handlePassword = async (values, _, reset) => {
        try {
            const { data } = await changePassword(values);
            login(data); // the API returns a new token
            reset();
            toast.success("Password changed");
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <div className="container py-4 py-lg-5">
            <div className="row g-4">
                <aside className="col-lg-4">
                    <div className="profile__side">
                        <span className="profile__avatar" aria-hidden="true">{user.name.charAt(0).toUpperCase()}</span>
                        <h1 className="h4 mb-1">{user.name}</h1>
                        <p className="text-body-secondary small">{user.email}</p>

                        <div className="profile__tabs">
                            {tabs.map(({ id, label, Icon }) => (
                                <button
                                    type="button"
                                    key={id}
                                    className={tab === id ? "active" : ""}
                                    aria-pressed={tab === id}
                                    onClick={() => setTab(id)}
                                >
                                    <Icon size={18} />
                                    {label}
                                </button>
                            ))}
                            <button type="button" onClick={logout}>
                                <LogOut size={18} />
                                Logout
                            </button>
                        </div>
                    </div>
                </aside>

                <div className="col-lg-8">
                    <div className="profile__panel">
                        {tab === "info" && (
                            <>
                                <h2 className="h5 mb-3">Account Details</h2>
                                <SimpleForm
                                    schema={infoSchema}
                                    fields={infoFields}
                                    defaultValues={{ name: user.name, email: user.email, phone: "" }}
                                    onSubmit={handleInfo}
                                    submitLabel="Save Changes"
                                />
                            </>
                        )}
                        {tab === "addresses" && <AddressBook />}
                        {tab === "password" && (
                            <>
                                <h2 className="h5 mb-3">Change Password</h2>
                                <SimpleForm
                                    key="password"
                                    schema={passwordSchema}
                                    fields={passwordFields}
                                    defaultValues={{ currentPassword: "", password: "", rePassword: "" }}
                                    onSubmit={handlePassword}
                                    submitLabel="Change Password"
                                />
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;