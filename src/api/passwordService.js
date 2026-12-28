import api from "./api";

export const forgotPassword = (email) =>
    api.post("/auth/forgotPasswords", { email });

export const verifyResetCode = (resetCode) =>
    api.post("/auth/verifyResetCode", { resetCode });

export const resetPassword = (email, newPassword) =>
    api.put("/auth/resetPassword", { email, newPassword });