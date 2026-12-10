const w_url = window.location;
const w_params = new URLSearchParams(w_url.search);

document.querySelectorAll('[data-href]').forEach(e => {
    e.addEventListener('click', () => {
        window.location.href = e.dataset.href;
    });
});