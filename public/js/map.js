const mapDataContainer = document.getElementById("map-data");
const rawCoordinates = mapDataContainer ? JSON.parse(mapDataContainer.getAttribute("data-coordinates")) : [77.2090, 28.6139];

// GeoJSON [Lng, Lat] ko Leaflet [Lat, Lng] mein convert karein
const mapCenter = [rawCoordinates[1], rawCoordinates[0]];

var map = L.map('map').setView(mapCenter, 9);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

L.marker(mapCenter).addTo(map)
    .bindPopup('Location is 100% accurate now!')
    .openPopup();

