// Geocoding with multiple fallbacks and coordinate parsing
async function geocodeAddress(address) {
  // 1) Direct coordinate parsing: "lat, lng" or "lat lng"
  const coords = parseCoordinates(address);
  if (coords) return coords;

  // 2) Try providers sequentially
  const providers = [
    query => nominatimSearch(query, false),              // Nominatim
    query => photonSearch(query),                        // Photon (komoot)
    query => mapsCoSearch(query),                        // maps.co (Nominatim mirror)
    query => nominatimSearch(`${query}, Việt Nam`, true) // Nominatim with VN suffix
  ];

  for (const provider of providers) {
    try {
      const result = await provider(address);
      if (result) return result;
    } catch (_) {
      // ignore and continue
    }
  }
  return null;
}

function parseCoordinates(text) {
  if (!text) return null;
  // Accept formats: "lat,lng", "lat lng"
  const m = text.trim().match(/^(-?\d{1,3}(?:\.\d+)?)[,\s]+(-?\d{1,3}(?:\.\d+)?)$/);
  if (!m) return null;
  const lat = parseFloat(m[1]);
  const lng = parseFloat(m[2]);
  if (Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
    return [lat, lng];
  }
  return null;
}

async function nominatimSearch(query, withLang) {
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1${withLang ? '&accept-language=vi,en' : ''}&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
  if (!res.ok) return null;
  const data = await res.json();
  if (Array.isArray(data) && data.length > 0) {
    return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
  }
  return null;
}

async function photonSearch(query) {
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=1`;
  const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
  if (!res.ok) return null;
  const data = await res.json();
  if (data && data.features && data.features.length > 0) {
    const c = data.features[0].geometry.coordinates; // [lng, lat]
    return [parseFloat(c[1]), parseFloat(c[0])];
  }
  return null;
}

async function mapsCoSearch(query) {
  const url = `https://geocode.maps.co/search?q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
  if (!res.ok) return null;
  const data = await res.json();
  if (Array.isArray(data) && data.length > 0) {
    return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
  }
  return null;
}
