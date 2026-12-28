// Runs in <head> before the page is painted, so the right theme is there from the first frame.
// Kept as a plain string because it must run before React loads.
export const themeScript = `
(function () {
    try {
        if (!location.pathname.startsWith("/docs")) return;
        var saved = localStorage.getItem("theme");
        var dark = saved === "dark" || (saved !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
        var root = document.documentElement;
        root.classList.toggle("dark", dark);
        root.style.colorScheme = dark ? "dark" : "light";
    } catch (e) {}
})();
`;