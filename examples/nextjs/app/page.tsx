"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function Home() {
    const [alias] = useState(Math.floor(Math.random() * 1000));
    const defaultEmail = `hamzabuzz88+test${alias}@gmail.com`;

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        setError("");

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;
        const name = formData.get("name") as string;

        const { data, error } = await authClient.signUp.email({
            email,
            password,
            name,
        });

        setLoading(false);

        if (error) {
            setError(error.message || "Failed to sign up");
        } else {
            setMessage("Account created! Check your email for verification.");
        }
    };

    const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        setError("");

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;

        const { data, error } = await authClient.requestPasswordReset({
            email,
            redirectTo: "/reset-password",
        });

        setLoading(false);

        if (error) {
            setError(error.message || "Failed to send reset email");
        } else {
            setMessage("Reset email sent! Check your inbox.");
        }
    };

    return (
        <div
            style={{
                maxWidth: 500,
                margin: "40px auto",
                padding: 40,
                fontFamily: "system-ui, sans-serif",
            }}
        >
            <h1 style={{ marginBottom: 20 }}>Better Auth Emails</h1>
            <p style={{ color: "#666", marginBottom: 30 }}>
                Test the email plugin integration properly.
            </p>

            {message && (
                <div
                    style={{
                        padding: 15,
                        background: "#dcfce7",
                        color: "#166534",
                        borderRadius: 8,
                        marginBottom: 20,
                    }}
                >
                    {message}
                </div>
            )}

            {error && (
                <div
                    style={{
                        padding: 15,
                        background: "#fee2e2",
                        color: "#991b1b",
                        borderRadius: 8,
                        marginBottom: 20,
                    }}
                >
                    {error}
                </div>
            )}

            <div
                style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: 12,
                    padding: 24,
                    marginBottom: 24,
                }}
            >
                <h2 style={{ fontSize: 20, marginBottom: 16 }}>1. Sign Up</h2>
                <p style={{ fontSize: 13, color: "#666", marginBottom: 16 }}>
                    Sends verification email + optional welcome email
                </p>

                <form onSubmit={handleSignUp} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
                            Name
                        </label>
                        <input
                            name="name"
                            type="text"
                            defaultValue="Test User"
                            required
                            style={{
                                width: "100%",
                                padding: "8px 12px",
                                borderRadius: 6,
                                border: "1px solid #d1d5db",
                                fontSize: 14,
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
                            Email
                        </label>
                        <input
                            name="email"
                            type="email"
                            defaultValue={defaultEmail}
                            required
                            style={{
                                width: "100%",
                                padding: "8px 12px",
                                borderRadius: 6,
                                border: "1px solid #d1d5db",
                                fontSize: 14,
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
                            Password
                        </label>
                        <input
                            name="password"
                            type="password"
                            defaultValue="password123"
                            required
                            style={{
                                width: "100%",
                                padding: "8px 12px",
                                borderRadius: 6,
                                border: "1px solid #d1d5db",
                                fontSize: 14,
                            }}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            marginTop: 8,
                            padding: "10px",
                            background: "#000",
                            color: "#fff",
                            borderRadius: 6,
                            border: "none",
                            fontSize: 14,
                            fontWeight: 500,
                            cursor: loading ? "not-allowed" : "pointer",
                            opacity: loading ? 0.7 : 1,
                        }}
                    >
                        {loading ? "Sending..." : "Create Account"}
                    </button>
                </form>
            </div>

            <div
                style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: 12,
                    padding: 24,
                }}
            >
                <h2 style={{ fontSize: 20, marginBottom: 16 }}>2. Forgot Password</h2>
                <p style={{ fontSize: 13, color: "#666", marginBottom: 16 }}>
                    Sends password reset email (make sure user exists first)
                </p>

                <form onSubmit={handleResetPassword} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
                            Email
                        </label>
                        <input
                            name="email"
                            type="email"
                            defaultValue={defaultEmail}
                            required
                            style={{
                                width: "100%",
                                padding: "8px 12px",
                                borderRadius: 6,
                                border: "1px solid #d1d5db",
                                fontSize: 14,
                            }}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            marginTop: 8,
                            padding: "10px",
                            background: "#fff",
                            color: "#000",
                            borderRadius: 6,
                            border: "1px solid #e5e7eb",
                            fontSize: 14,
                            fontWeight: 500,
                            cursor: loading ? "not-allowed" : "pointer",
                            opacity: loading ? 0.7 : 1,
                        }}
                    >
                        {loading ? "Sending..." : "Send Reset Email"}
                    </button>
                </form>
            </div>
        </div>
    );
}
