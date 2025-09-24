const CHAT_CONFIG = {
    position: 'bottom-right',
    theme: 'dark',
    welcome: 'Hello! How can I assist you today?'
};

// Helper to create and append the chat launcher label
function addChatLabel() {
    const launcher = document.getElementById('chat-launcher');
    if (!launcher) return; // nothing to do if launcher isn't present

    // Prevent duplicates if this runs more than once
    if (launcher.querySelector('.chat-label')) return;

    const chatLabel = document.createElement('div');
    chatLabel.innerText = 'Chat';
    chatLabel.className = 'chat-label';
    launcher.appendChild(chatLabel);
}

// If DOM is already loaded, add immediately; otherwise wait for DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addChatLabel);
} else {
    addChatLabel();
}

const panel = document.getElementById('chat-panel');
const launcher = document.getElementById('chat-launcher');
launcher.addEventListener('click', () => {    // click event listener for the chat launcher
    panel.classList.toggle('open'); // Toggle the 'open' class on the chat panel
    panel.setAttribute('aria-hidden', !panel.classList.contains('open')); // Update ARIA hidden attribute depending on whether panel is open or closed
});

// Chat input handling
const inputForm = document.getElementById('chat-input-form');
const inputField = document.getElementById('chat-input');
const messagesContainer = document.getElementById('chat-messages');

function appendMessage(text, from = 'user') {
    if (!messagesContainer) return;
    const msg = document.createElement('div');
    msg.className = `chat-message ${from}`;
    msg.innerText = text;
    messagesContainer.appendChild(msg);
    // keep latest message visible
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

if (inputForm && inputField) {
    inputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = inputField.value.trim();
        if (!text) return;
        appendMessage(text, 'user');
        inputField.value = '';
        inputField.focus();

        // simple simulated bot reply
        setTimeout(() => {
            appendMessage('Thanks — I received: ' + text, 'bot');
        }, 600);
    });

    // Optional: send on Enter without Shift
    inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            inputForm.requestSubmit();
        }
    });
}

