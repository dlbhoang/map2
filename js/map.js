const map = L.map("map").setView([10.762622, 106.660172], 13);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; OpenStreetMap',
  maxZoom: 19
}).addTo(map);
