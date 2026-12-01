import { useEffect, useState } from "react";

const STORAGE_KEY = "theme";

// Light unless the visitor has chosen dark. Storage can throw (private mode,
// blocked cookies), so a failure just means "no saved choice".
function readTheme() {
    try {
        return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
}

export function useTheme() {
    const [theme, setTheme] = useState(readTheme);

    // The CSS colour tokens switch on <html data-theme="...">
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const toggleTheme = () => {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // The switch still works for this visit, it just won't be remembered
        }
    };

    return { theme, toggleTheme };
}
