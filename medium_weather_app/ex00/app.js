const statusText = document.getElementById("status");
const coordsText = document.getElementById("coords");
const geoButton = document.getElementById("geo-btn");

// Call geolocation on app start
getLocation();

// Call geolocation when clicking GPS button
geoButton.addEventListener("click", getLocation);

function getLocation() {
    statusText.textContent = "Getting your location...";

    if (!navigator.geolocation) {
        statusText.textContent = "Geolocation is not supported by your browser.";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        // SUCCESS
        (position) => {
            const lat = position.coords.latitude.toFixed(5);
            const lon = position.coords.longitude.toFixed(5);

            statusText.textContent = "Your coordinates:";
            coordsText.textContent = `Latitude: ${lat}, Longitude: ${lon}`;
        },

        // ERROR
        (error) => {
            if (error.code === error.PERMISSION_DENIED) {
                statusText.textContent = "Location access denied.";
                coordsText.textContent = "Please use the search bar to get weather.";
            } else {
                statusText.textContent = "Unable to get your location.";
                coordsText.textContent = "Try again later.";
            }
        }
    );
}
