// Tabs and Panels
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');

let currentIndex = 0; // default tab (Currently)
let userText = "";   // stores search or geolocation text

// Click tab switch
tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => switchTab(i));
});

function switchTab(index) {
    currentIndex = index;

    // Update bottom bar
    tabs.forEach(t => t.classList.remove('active'));
    tabs[index].classList.add('active');

    // Update panel
    panels.forEach(p => p.classList.remove('active'));
    panels[index].classList.add('active');

    // Update displayed content with selected tab name + user text
    updatePanels();
}

/* ------------------- TOPBAR LOGIC (EX01) ------------------- */
const searchInput = document.getElementById('search');
const geoBtn = document.querySelector('.geo-btn');

// When user types in search
searchInput.addEventListener('input', () => {
    userText = searchInput.value.trim();
    updatePanels();
});

// When geolocation button is clicked
geoBtn.addEventListener('click', () => {
    userText = "Geolocation";
    searchInput.value = ""; // clear search field
    updatePanels();
});

/* -------------------- UPDATE PANEL TEXT -------------------- */
function updatePanels() {
    panels.forEach(panel => {
        const tabName = panel.dataset.panel; // currently / today / weekly
        let text = tabName.charAt(0).toUpperCase() + tabName.slice(1);
        
        if (userText !== "") {
            text += " — " + userText;
        }
        
        panel.textContent = text;
    });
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
        switchTab(currentIndex + 1); // left swipe
    } else if (diff < 0 && currentIndex > 0) {
        switchTab(currentIndex - 1); // right swipe
    }
}
