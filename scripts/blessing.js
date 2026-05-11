export function initBlessingPage() {
    const page = document.getElementById('blessing-page');
    const envelope = document.getElementById('envelope');
    if (!page || !envelope) return;

    // Explicitly show via display first
    page.style.display = 'block';

    // Tiny delay to allow display change to register before starting opacity transition
    setTimeout(() => {
        page.classList.add('visible');
    }, 50);

    // Envelope open/close toggle
    envelope.addEventListener('click', () => {
        envelope.classList.toggle('opened');
    });
}
