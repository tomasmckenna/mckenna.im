const root = document.documentElement;
try {
    root.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
} catch {
    // Storage may be disabled.
}

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.theme button');
    function updateButtons() {
        const selected = root.classList.contains('dark') ? 'dark' : 'light';
        buttons.forEach(button => button.setAttribute('aria-pressed', button.value === selected));
    }
    updateButtons();
    buttons.forEach(button => button.addEventListener('click', () => {
        root.classList.toggle('dark', button.value === 'dark');
        updateButtons();
        try {
            localStorage.setItem('theme', button.value);
        } catch {
            // The selection still works for the current page.
        }
    }));
});
