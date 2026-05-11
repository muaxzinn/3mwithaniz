import { initClover } from './clover.js';

function init() {
    const openBtn = document.getElementById('open-btn');
    const entranceOverlay = document.getElementById('entrance-overlay');
    const bgMusic = document.getElementById('bg-music');
    const muteBtn = document.getElementById('mute-btn');
    const iconSound = document.getElementById('icon-sound');
    const iconMute = document.getElementById('icon-mute');

    if (!openBtn) return;

    // Handle Entrance
    openBtn.addEventListener('click', () => {
        // 1. Start fade out immediately
        entranceOverlay.style.opacity = '0';
        entranceOverlay.style.pointerEvents = 'none'; // Prevent double clicks

        // 2. Play music (user interaction context is active here)
        bgMusic.play().catch(error => {
            console.log("Audio playback failed.", error);
        });

        // 3. Initialize Clover Interactions
        initClover();

        // 4. Fully remove overlay after transition
        setTimeout(() => {
            entranceOverlay.style.display = 'none';
        }, 850);

        // 5. Show mute button after overlay fades
        setTimeout(() => {
            muteBtn.classList.add('visible');
        }, 900);
    });

    // Mute / Unmute toggle
    muteBtn.addEventListener('click', () => {
        bgMusic.muted = !bgMusic.muted;
        if (bgMusic.muted) {
            iconSound.classList.add('hidden');
            iconMute.classList.remove('hidden');
        } else {
            iconSound.classList.remove('hidden');
            iconMute.classList.add('hidden');
        }
    });
}

// Modules are deferred by default, but DOMContentLoaded might have already fired.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
