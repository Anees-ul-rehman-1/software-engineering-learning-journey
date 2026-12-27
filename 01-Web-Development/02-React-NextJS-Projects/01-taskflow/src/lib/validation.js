export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]{2,})\S{8,64}$/;


export const PASSWORD_RULES = [
    {
        id: "length",
        label: "8-64 characters",
        test: (pw) => pw.length >= 8 && pw.length <= 64,
    },
    {
        id: "lower",
        label: "At least 1 lowercase letter (a-z)",
        test: (pw) => /[a-z]/.test(pw),
    },
    {
        id: "upper",
        label: "At least 1 uppercase letter (A-Z)",
        test: (pw) => /[A-Z]/.test(pw),
    },
    {
        id: "symbol",
        label: "At least 2 special characters (@, #, $, !, etc.)",
        // test: (pw) => /(?=.*[^A-Za-z0-9\s]{2,})/.test(pw),
        test: (pw) => (pw.match(/[^A-Za-z0-9\s]/g) || []).length >= 2,
    },
    {
        id: "noSpace",
        label: "No spaces",
        test: (pw) => !/\s/.test(pw),
    },
];

export function validateForm(values, isSignup) {
    const newErrors = {};
    const email = values.email.trim();
    const password = values.password;

    if (!email)
        newErrors.email = "Please enter your email address.";
    else if (!EMAIL_REGEX.test(email))
        newErrors.email = "Please enter a valid email address";

    if (!password)
        newErrors.password = "Please enter your password.";
    else if (isSignup && !PASSWORD_REGEX.test(password))
        newErrors.password = "Use 8–64 characters with uppercase, lowercase, a number, and at least 2 symbols (no spaces).";

    return newErrors;
}