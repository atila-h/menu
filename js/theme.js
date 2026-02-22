const Theme = {
    STORAGE_KEY: 'cafe_theme',

    getTheme() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved) return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    },

    setTheme(theme) {
        localStorage.setItem(this.STORAGE_KEY, theme);
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeToggle();
    },

    toggle() {
        const current = this.getTheme();
        this.setTheme(current === 'dark' ? 'light' : 'dark');
    },

    init() {
        const theme = this.getTheme();
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeToggle();
    },

    updateThemeToggle() {
        const toggle = document.getElementById('theme-toggle');
        if (toggle) {
            const isDark = this.getTheme() === 'dark';
            toggle.innerHTML = isDark ? '☀️' : '🌙';
            toggle.setAttribute('aria-label', isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک');
        }
    }
};
