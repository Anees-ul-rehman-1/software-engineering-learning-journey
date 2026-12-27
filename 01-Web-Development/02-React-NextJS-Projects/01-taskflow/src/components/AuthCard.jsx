import { useState } from "react";
import { supabase } from "../lib/supabase";
import { PASSWORD_RULES, validateForm } from "../lib/validation.js";
import { Eye, EyeOff } from "lucide-react";
import { useRef } from "react";


function getFriendlyAuthError(error) {
    switch (error?.code) {

        // login errors
        case "invalid_credentials":
            return "Incorrect email or password.";
        case "email_not_confirmed":
            return "Please confirm your email before signing in.";
        case "user_banned":
            return "This account has been disabled";

        // sign up errors
        case "user_already_exists":
        case "email_exists":
            return "An account with this email already exists";
        case "signup_disabled":
            return "New account sign-ups are currently disabled";

        // shared rate limit error
        case "over_request_rate_limit":
        case "over_email_send_rate_limit":
            return "Too many attempts. Please wait a moment and try again.";

        default:
            if (error?.message === "Invalid login credentials") {
                return "Incorrect email or password.";
            }
            return "Unable to complete your request. Please try again.";
    }
}

export function AuthCard() {
    const emailRef = useRef(null);
    const passwordRef = useRef(null);

    const [creatingAccount, setCreatingAccount] = useState(false);
    const [authData, setAuthData] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [authError, setAuthError] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;
        setAuthData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: "" }))
    }

    function handleFormMode() {
        setCreatingAccount(prev => !prev);
        setErrors({});
        setAuthError("");
        setAuthData({ email: "", password: "" })
        setShowPassword(false);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const newErrors = validateForm(authData, creatingAccount);
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            if (newErrors.email)
                emailRef.current?.focus();
            else if (newErrors.password)
                passwordRef.current?.focus();

            return;
        }

        setAuthError("");
        setLoading(true);
        setShowPassword(false);

        try {
            const email = authData.email.trim();
            const password = authData.password;

            const { error } = creatingAccount
                ? await supabase.auth.signUp({ email, password })
                : await supabase.auth.signInWithPassword({ email, password });

            if (error) throw error;
            setAuthData({ email: "", password: "" });

        } catch (error) {
            setAuthError(getFriendlyAuthError(error));

        } finally {
            setLoading(false);
        }



    }

    return (
        <>
            <section
                className="flex flex-1 w-full items-center justify-center px-4 py-12 "
            >
                <div className="flex flex-col text-slate-500 w-[min(90%,450px)] border border-slate-200 bg-white gap-4 items-center justify-center p-8 rounded shadow-2xl dark:shadow-slate-900 dark:text-slate-400 dark:border-slate-800 dark:bg-slate-900">

                    <div className="text-center">
                        <h1 className="font-bold text-2xl text-slate-900 dark:text-slate-100">Welcome back</h1>
                        <p>{creatingAccount ? "Create Account" : "Sign in"} to manage your daily personal and team tasks.</p>
                    </div>

                    <form
                        noValidate
                        className="w-full flex flex-col gap-4"
                        onSubmit={handleSubmit}
                    >
                        <div className="flex flex-col gap-1">
                            <label
                                className="text-slate-900 dark:text-slate-100 font-semibold"
                                htmlFor="email"
                            >
                                Email
                            </label>

                            <input
                                ref={emailRef}
                                id="email"
                                name="email"
                                type="email"
                                autoComplete={creatingAccount ? "email" : "username"}
                                aria-invalid={Boolean(errors.email)}
                                value={authData.email}
                                onChange={handleChange}
                                placeholder="enter your email"
                                className={`w-full border p-2 outline-none ${errors.email
                                    ? 'border-red-500 focus:border-red-500'
                                    : 'border-slate-200 dark:border-slate-800 focus:border-blue-300'
                                    }`}
                            />

                            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                        </div>

                        <div className="flex flex-col gap-1">
                            <label
                                className="text-slate-900 dark:text-slate-100 font-semibold"
                                htmlFor="password"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    ref={passwordRef}
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete={creatingAccount ? "new-password" : "current-password"}
                                    aria-invalid={Boolean(errors.password)}
                                    value={authData.password}
                                    onChange={handleChange}
                                    placeholder="enter your password"
                                    className={`w-full border p-2 pr-10 outline-none ${errors.password
                                        ? 'border-red-500 focus:border-red-500'
                                        : 'border-slate-200 dark:border-slate-800 focus:border-blue-300'
                                        }`}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(prev => !prev)}
                                    aria-label={showPassword ? "Hide password" : "show password"}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>

                            {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}

                            {!creatingAccount &&
                                <button type="button" className="text-end cursor-pointer">
                                    Forgot password?
                                </button>
                            }

                            {creatingAccount && authData.password.length > 0 && (
                                <ul className="mt-1 space-y-1 text-xs">
                                    {PASSWORD_RULES.map(rule => {
                                        const passed = rule.test(authData.password);
                                        return (
                                            <li
                                                key={rule.id}
                                                className={
                                                    passed
                                                        ? "text-emerald-600 dark:text-emerald-400"
                                                        : "text-slate-500 dark:text-slate-400"
                                                }
                                            >
                                                {passed ? "✓" : "•"} {rule.label}
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>

                        <div className="flex flex-col gap-1 items-center justify-center w-full">
                            <button
                                disabled={loading}
                                type="submit"
                                className={`text-slate-100 border border-blue-700 px-2 py-1 w-full ${loading
                                    ? 'cursor-not-allowed bg-blue-400'
                                    : 'cursor-pointer bg-blue-600'
                                    }`}
                            >
                                {loading
                                    ? creatingAccount
                                        ? "Creating account. . ."
                                        : "Signing in. . ."
                                    : creatingAccount
                                        ? "Create account"
                                        : "Sign in"
                                }
                            </button>
                            {authError && <p className="text-xs text-red-500">{authError}</p>}
                            <div className="flex flex-wrap items-center justify-center">
                                <p>
                                    {creatingAccount ? "Already have an account?" : "Don't have an account?"}
                                </p>

                                <button
                                    type="button"
                                    onClick={handleFormMode}
                                    className="text-blue-600 font-semibold cursor-pointer">
                                    {creatingAccount ? "Sign in" : "Create Account"}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </section >
        </>
    )
}