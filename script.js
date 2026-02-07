/**
 * Text Scramble Effect
 * Creates a cryptic letter-shuffling animation before revealing the final text
 */
class TextScramble {
    constructor(element) {
        this.element = element;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }

    setText(newText) {
        const oldText = this.element.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        this.queue = [];

        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 20);
            const end = start + Math.floor(Math.random() * 20);
            this.queue.push({ from, to, start, end });
        }

        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }

    update() {
        let output = '';
        let complete = 0;

        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];

            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="scramble-char">${char}</span>`;
            } else {
                output += from;
            }
        }

        this.element.innerHTML = output;

        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }

    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// Initialize text scramble on the button
document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.streamlit-btn');
    const textElement = button.querySelector('.btn-text');
    const originalText = button.dataset.text;

    const scrambler = new TextScramble(textElement);

    // Add scramble effect on hover
    button.addEventListener('mouseenter', () => {
        scrambler.setText(originalText);
    });

    // Optional: Scramble again on mouse leave for extra effect
    button.addEventListener('mouseleave', () => {
        scrambler.setText(originalText);
    });

    // Initial scramble animation on page load
    setTimeout(() => {
        scrambler.setText(originalText);
    }, 500);

    // Add dynamic CSS for scramble characters
    const style = document.createElement('style');
    style.textContent = `
        .scramble-char {
            color: rgba(255, 255, 255, 0.5);
        }
    `;
    document.head.appendChild(style);
});
