import { messages } from './data.js';
import { triggerFinale } from './finale.js';

let leavesPlucked = 0;
let currentActiveLeaf = null;

export function initClover() {
    const leafWrappers = document.querySelectorAll('.leaf-wrapper');
    const messageOverlay = document.getElementById('message-overlay');
    const messageText = document.getElementById('message-text');
    const closeMsgBtn = document.getElementById('close-msg-btn');

    leafWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', function() {
            // If already interacting with a leaf or leaf is fading, do nothing
            if (currentActiveLeaf || this.classList.contains('fading') || this.classList.contains('reading')) return;

            currentActiveLeaf = this;
            
            // Apply reading class to trigger CSS flip and scale
            this.classList.add('reading');
            
            // Centering logic: move from current positioned transform to center
            this.style.transform = `translate(-50%, -50%)`;
            this.style.left = '50%';
            this.style.top = '50%';
            this.style.zIndex = '100';

            // Wait for flip animation then show message
            setTimeout(() => {
                // Use leavesPlucked to always show messages in order (0, 1, 2, 3)
                messageText.textContent = messages[leavesPlucked].text;
                
                // Keep the same font for all Thai messages
                messageText.style.fontFamily = "var(--font-sans)";
                
                messageOverlay.classList.add('active');
            }, 600); // Wait 600ms for CSS flip transition
        });
    });

    closeMsgBtn.addEventListener('click', () => {
        if (!currentActiveLeaf) return;

        // Hide message overlay
        messageOverlay.classList.remove('active');

        // Fade away the leaf completely
        setTimeout(() => {
            currentActiveLeaf.classList.remove('reading');
            currentActiveLeaf.classList.add('fading');
            
            currentActiveLeaf = null;
            leavesPlucked++;

            // Check for Grand Finale
            if (leavesPlucked === 4) {
                setTimeout(() => {
                    document.getElementById('clover-container').style.display = 'none';
                    triggerFinale();
                }, 1000); // Wait for the last leaf to finish fading
            }
        }, 300); // Short delay after overlay hides
    });
}
