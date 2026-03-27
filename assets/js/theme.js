const THEME_OPTIONS = {
    light: "light",
    dark: "dark"
};

const root = document.documentElement;
const themeToggleButton = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("icon-theme");
function getNextTheme(theme) {
    return theme === THEME_OPTIONS.dark ? THEME_OPTIONS.light : THEME_OPTIONS.dark;
}

function updateThemeButton(theme) {
    if (!themeToggleButton || !themeIcon) {
        return;
    }

    const nextTheme = getNextTheme(theme);
    const nextThemeLabel = nextTheme === THEME_OPTIONS.light ? "claro" : "escuro";

    const shouldShowMoon = nextTheme === THEME_OPTIONS.dark;
    themeIcon.setAttribute("src", shouldShowMoon ? "./assets/icons/moon.svg" : "./assets/icons/sun.svg");
    themeIcon.classList.toggle("icon-moon", shouldShowMoon);
    themeToggleButton.setAttribute("aria-label", `Ativar tema ${nextThemeLabel}`);
    themeToggleButton.setAttribute("title", `Ativar tema ${nextThemeLabel}`);
}

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    updateThemeButton(theme);
}

function toggleTheme() {
    const currentTheme = root.getAttribute("data-theme") || THEME_OPTIONS.dark;
    const nextTheme = getNextTheme(currentTheme);
    applyTheme(nextTheme);
}

const initialTheme = root.getAttribute("data-theme") === THEME_OPTIONS.light
    ? THEME_OPTIONS.light
    : THEME_OPTIONS.dark;
applyTheme(initialTheme);

if (themeToggleButton) {
    themeToggleButton.addEventListener("click", toggleTheme);
}
