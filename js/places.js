async function findNearbyPlaces(lat, lon, maxDistanceKm, agentName) {
  const url = "https://overpass-api.de/api/interpreter";
  const query = `
    [out:json];
    node(around:${maxDistanceKm * 1000}, ${lat}, ${lon})[amenity~"restaurant|cafe|fast_food|bakery|ice_cream|bar|pub"];
    out;
  `;

  const res = await fetch(url, { method: "POST", body: query });
  const json = await res.json();

  const iconMap = {
    restaurant: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
    fast_food: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png",
    cafe: "https://cdn-icons-png.flaticon.com/512/2979/2979647.png",
    bar: "https://cdn-icons-png.flaticon.com/512/1247/1247833.png",
    pub: "https://cdn-icons-png.flaticon.com/512/483/483356.png",
    food_court: "https://cdn-icons-png.flaticon.com/512/1532/1532782.png",
    ice_cream: "https://cdn-icons-png.flaticon.com/512/685/685352.png",
    bakery: "https://cdn-icons-png.flaticon.com/512/3132/3132693.png"
  };

  json.elements.forEach(el => {
    const dist = haversineDistance(lat, lon, el.lat, el.lon);
    if (dist <= maxDistanceKm) {
      const name = el.tags.name || "Quán ăn";
      const type = el.tags.amenity || "restaurant";
      const iconUrl = iconMap[type] || "https://cdn-icons-png.flaticon.com/512/1046/1046784.png";

      const customIcon = L.icon({
        iconUrl,
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        popupAnchor: [0, -30]
      });

      L.marker([el.lat, el.lon], { icon: customIcon })
        .addTo(map)
        .bindPopup(`<b>${name}</b><br>Loại: ${type}<br>Đoàn: ${agentName}<br>Khoảng cách: ${dist.toFixed(2)} km`);
    }
  });
}
