// Tabs and Panels
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');

let currentIndex = 0; // default tab (Currently)

// Click tab switch
tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => switchTab(i));
});

// Switch tab function
function switchTab(index) {
    currentIndex = index;

    // Update bottom bar
    tabs.forEach(t => t.classList.remove('active'));
    tabs[index].classList.add('active');

    // Update panel
    panels.forEach(p => p.classList.remove('active'));
    panels[index].classList.add('active');
}

/* ------------------------- SWIPE HANDLING ------------------------- */
let startX = 0;
let endX = 0;

const content = document.getElementById('content-area');

content.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
});

content.addEventListener('touchend', e => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

function handleSwipe() {
    const diff = startX - endX;

    if (Math.abs(diff) < 50) return; // Ignore small movement

    if (diff > 0 && currentIndex < 2) {
        // Swipe left → next tab
        switchTab(currentIndex + 1);
    } else if (diff < 0 && currentIndex > 0) {
        // Swipe right → previous tab
        switchTab(currentIndex - 1);
    }
}
