const API_URL = import.meta.env.VITE_APP_URL;

export function imageUrl(path) {
    if(!path) return null;
    return `${API_URL}/${path.replace(/\\/g, "/")}`;
}