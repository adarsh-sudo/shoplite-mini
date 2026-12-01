import { useEffect } from "react";

const SITE_NAME = "ShopLite";

// Sets the tab title to "<title> | ShopLite" (or just "ShopLite" when no title
// is given) and puts the previous title back when the page unmounts.
export function useDocumentTitle(title) {
    useEffect(() => {
        const previous = document.title;
        document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
        return () => {
            document.title = previous;
        };
    }, [title]);
}
