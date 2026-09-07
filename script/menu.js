document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchMenu');

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const keyword = this.value.toLowerCase();
            const items = document.querySelectorAll('.menu-item-box');

            items.forEach(item => {
                const title = item.querySelector('h5').innerText.toLowerCase();
                const description = item.querySelector('p.text-muted').innerText.toLowerCase();

                if (title.includes(keyword) || description.includes(keyword)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
});