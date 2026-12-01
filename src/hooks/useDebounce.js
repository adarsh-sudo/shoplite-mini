import { useState, useEffect } from "react";


// We are using setTimeout to delay the update of the debounced value until 
// after the specified delay has passed since the last time the value changed. 
// This is useful for scenarios like search input, where we want to wait until
// the user has stopped typing before making an API call or performing some action.
export function useDebounce(value, delay = 300) {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
    }, [value, delay]);
    return debounced;
    }
