document.addEventListener('DOMContentLoaded', () => {
    const plot = document.getElementById('scatterPlot');
    const form = document.getElementById('statusForm');

    // Configuration
    const config = {
        minAge: 20,
        maxAge: 60,
        minHeight: 150,
        maxHeight: 190,
        populationSize: 50
    };

    // Generate random population dots
    function generatePopulation() {
        for (let i = 0; i < config.populationSize; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot population-dot';

            // Random positions
            const age = Math.random() * (config.maxAge - config.minAge) + config.minAge;
            const height = Math.random() * (config.maxHeight - config.minHeight) + config.minHeight;

            setPosition(dot, age, height);
            plot.appendChild(dot);
        }
    }

    // Calculate position percentages
    // X-axis = Height (Left to Right)
    // Y-axis = Age (Top to Bottom? Or Bottom to Top? Usually graphs are bottom-up, but let's check reference.
    // Reference image has text "TXT" at bottom, "Archive" at bottom right.
    // Let's assume standard: X=Height (Low->High), Y=Age (Low->High, so bottom is 20, top is 60)
    function setPosition(element, age, height) {
        const x = ((height - config.minHeight) / (config.maxHeight - config.minHeight)) * 100;
        const y = ((age - config.minAge) / (config.maxAge - config.minAge)) * 100;

        // CSS left/bottom
        element.style.left = `${Math.max(0, Math.min(100, x))}%`;
        element.style.bottom = `${Math.max(0, Math.min(100, y))}%`;
    }

    // Handle User Input
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Remove existing user dot
        const existing = document.querySelector('.user-dot');
        if (existing) existing.remove();

        const age = parseFloat(document.getElementById('age').value);
        const height = parseFloat(document.getElementById('height').value);

        if (age && height) {
            const userDot = document.createElement('div');
            userDot.className = 'dot user-dot';
            setPosition(userDot, age, height);

            // Add tooltip/label
            const label = document.createElement('div');
            label.className = 'user-label';
            label.innerText = 'YOU';
            userDot.appendChild(label);

            plot.appendChild(userDot);

            // Animation
            requestAnimationFrame(() => {
                userDot.style.transform = 'translate(-50%, 50%) scale(1.5)';
            });
        }
    });

    generatePopulation();
});
