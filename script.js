
// Shared interactions for all portfolio pages.

document.addEventListener("DOMContentLoaded", () => {

    // Footer year
    document.querySelectorAll("#year, .year").forEach((node) => {
        node.textContent = new Date().getFullYear();
    });

    // Mobile navigation
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });
        });
    }

    // Light/dark theme
    const themeButton = document.querySelector(".theme-toggle");

    const savedTheme = localStorage.getItem(
        "heera-portfolio-theme"
    );

    const preferredDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;

    const initialTheme =
        savedTheme || (preferredDark ? "dark" : "light");

    function applyTheme(theme) {
        document.documentElement.setAttribute(
            "data-theme",
            theme
        );

        if (themeButton) {
            themeButton.textContent =
                theme === "dark" ? "☀" : "☾";

            themeButton.setAttribute(
                "aria-label",
                theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
            );
        }
    }

    applyTheme(initialTheme);

    if (themeButton) {
        themeButton.addEventListener("click", () => {
            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const nextTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(nextTheme);

            localStorage.setItem(
                "heera-portfolio-theme",
                nextTheme
            );
        });
    }

});
