function setOutfit(character, outfitName) {
    // Hide all outfits for this character
    const svg = document.getElementById(character + 'Svg');
    const layers = svg.getElementsByClassName('outfit-layer');
    for (let layer of layers) {
        layer.style.display = 'none';
    }

    // Show selected outfit
    const selected = document.getElementById(character + '-' + outfitName);
    if (selected) {
        selected.style.display = 'block';
    }
}

// Initialize with Casual
document.addEventListener('DOMContentLoaded', () => {
    setOutfit('man', 'casual');
    setOutfit('woman', 'casual');
});
