import { initBlessingPage } from './blessing.js';

export function triggerFinale() {
    const finaleStage = document.getElementById('finale-stage');
    const pristineClover = document.getElementById('pristine-clover');
    const particleContainer = document.getElementById('particle-container');
    const finaleText = document.getElementById('finale-text');

    // Stage 1: Show finale stage
    finaleStage.style.display = 'flex';
    
    // Tiny delay to allow display change to register before starting opacity transition
    setTimeout(() => {
        finaleStage.classList.add('active');
    }, 50);

    // After a bit more delay, show the pristine clover
    setTimeout(() => {
        pristineClover.classList.add('show');
    }, 200);

    // Stage 2: Sticker Rain (starts after clover has fully faded in)
    setTimeout(() => {
        startParticleRain(particleContainer);
    }, 2500);

    // Stage 3 & 4: Fade out clover and rain, show final text
    setTimeout(() => {
        // Fade out pristine clover
        pristineClover.classList.remove('show');
        pristineClover.classList.add('fade-out');

        // Stop creating new particles
        stopParticleRain();

        // Fade out existing particles smoothly
        particleContainer.style.transition = 'opacity 2s ease';
        particleContainer.style.opacity = '0';

        // Stage 4: Show elegant text
        setTimeout(() => {
            finaleText.classList.add('show');
            finaleText.style.display = 'block';
            finaleText.style.top = '50%';
            finaleText.style.transform = 'translateY(-50%) scale(1)';

            // Stage 5: Transition to blessing page
            setTimeout(() => {
                finaleStage.style.transition = 'opacity 1.5s ease';
                finaleStage.style.opacity = '0';
                setTimeout(() => {
                    finaleStage.classList.remove('active');
                    finaleStage.style.opacity = '';
                    finaleStage.style.display = 'none'; // Fully hide
                    initBlessingPage();
                }, 1500);
            }, 3500);

        }, 1500);
        
    }, 8000);
}

let rainInterval;

function startParticleRain(container) {
    const createParticle = () => {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize type: 50% heart, 50% mini clover
        if (Math.random() > 0.5) {
            particle.classList.add('particle-heart');
        } else {
            particle.classList.add('particle-clover');
        }

        // Randomize starting position (X axis)
        const startPosX = Math.random() * window.innerWidth;
        particle.style.left = `${startPosX}px`;

        // Randomize animation duration (falling speed)
        const duration = Math.random() * 3 + 2; // 2s to 5s
        particle.style.animationDuration = `${duration}s`;

        // Add to container
        container.appendChild(particle);

        // Remove particle after animation to keep DOM clean
        setTimeout(() => {
            if (particle.parentNode === container) {
                container.removeChild(particle);
            }
        }, duration * 1000);
    };

    // Create a particle every 100ms
    rainInterval = setInterval(createParticle, 100);
}

function stopParticleRain() {
    clearInterval(rainInterval);
}
