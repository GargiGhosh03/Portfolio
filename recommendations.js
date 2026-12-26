
document.addEventListener("DOMContentLoaded", () => {

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const themeColor = document.getElementById("theme-color");

    if (!themeToggle || !themeIcon) return;

    // APPLY THEME
    function setTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        localStorage.setItem("portfolio-theme", theme);

        themeIcon.textContent = theme === "dark" ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        if (themeColor) {
            themeColor.setAttribute(
                "content",
                theme === "dark" ? "#171914" : "#f8f7f3"
            );
        }
    }

    // LOAD SAVED THEME FROM MAIN PORTFOLIO
    const savedTheme = localStorage.getItem("portfolio-theme") || "light";

    setTheme(savedTheme);

    // TOGGLE LIGHT / DARK MODE
    themeToggle.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        setTheme(currentTheme === "dark" ? "light" : "dark");

    });

});
