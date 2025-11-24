// Small interactivity: filter and search
document.addEventListener('DOMContentLoaded', () => {
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    const filter = document.getElementById('filter');
    const search = document.getElementById('search');
    const grid = document.getElementById('reviewsGrid');
    const cards = Array.from(grid.querySelectorAll('.card'));

    function applyFilter() {
        const q = search.value.trim().toLowerCase();
        const platform = filter.value;
        cards.forEach(card => {
            const title = card.querySelector('.title').textContent.toLowerCase();
            const tag = card.querySelector('.tag').textContent;
            const matchesQ = q === '' || title.includes(q) || card.querySelector('.excerpt').textContent.toLowerCase().includes(q);
            const matchesPlatform = platform === 'all' || tag === platform;
            card.style.display = (matchesQ && matchesPlatform) ? '' : 'none';
        });
    }

    search.addEventListener('input', applyFilter);
    filter.addEventListener('change', applyFilter);
});
