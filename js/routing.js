async function showAllRoutes() {
  map.eachLayer(layer => {
    if (layer instanceof L.Marker || layer instanceof L.Polyline || layer instanceof L.TileLayer) {
      map.removeLayer(layer);
    }
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19
  }).addTo(map);

  const distance = parseFloat(document.getElementById("distanceSelect").value);
  let drewAnyRoute = false;
  let markers = []; // Lưu tất cả markers để quản lý popup

  for (const agent of agents) {
    const waypoints = [];
    for (const point of agent.route) {
      const coords = await geocodeAddress(point);
      if (coords) {
        waypoints.push(L.latLng(coords[0], coords[1]));
        // Tìm các mục tiêu gần điểm này (trừ các điểm trong agent.route)
        for (const otherAgent of agents) {
          if (otherAgent === agent) continue;
          for (const target of otherAgent.route) {
            if (!agent.route.includes(target)) {
              const targetCoords = await geocodeAddress(target);
              if (targetCoords) {
                const d = haversineDistance(coords[0], coords[1], targetCoords[0], targetCoords[1]);
                if (d <= distance) {
                  // Thêm marker đặc biệt cho mục tiêu gần
                  const icon = L.icon({
                    iconUrl: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
                    iconSize: [32, 32],
                    iconAnchor: [16, 32],
                    popupAnchor: [0, -30]
                  });
                  const marker = L.marker([targetCoords[0], targetCoords[1]], { icon })
                    .addTo(map)
                    .bindPopup(`
                      <div style="text-align: center;">
                        <div style="font-size: 16px; font-weight: bold; color: #e74c3c; margin-bottom: 8px;">
                          🎯 Mục tiêu gần
                        </div>
                        <div style="font-size: 14px; margin-bottom: 5px;">
                          <strong>${target}</strong>
                        </div>
                        <div style="font-size: 12px; color: #666;">
                          Khoảng cách: <strong>${d.toFixed(2)} km</strong>
                        </div>
                      </div>
                    `, {
                      maxWidth: 250,
                      className: 'custom-popup'
                    });
                  
                  // Thêm event listener để đóng popup khác khi mở popup này
                  marker.on('click', function() {
                    markers.forEach(m => {
                      if (m !== marker && m.isPopupOpen()) {
                        m.closePopup();
                      }
                    });
                  });
                  
                  markers.push(marker);
                }
              }
            }
          }
        }
      }
    }

    if (waypoints.length >= 2) {
      drewAnyRoute = true;
      const routingControl = L.Routing.control({
        waypoints,
        router: L.Routing.osrmv1({ serviceUrl: "https://router.project-osrm.org/route/v1", profile: "car" }),
        lineOptions: {
          styles: [{ color: agent.color, weight: 4 }]
        },
        addWaypoints: false,
        draggableWaypoints: false,
        createMarker: (i, wp) => {
          let iconUrl;
          const iconSize = [35, 35];
          if (i === 0)
            iconUrl = "https://cdn-icons-png.flaticon.com/512/684/684908.png";
          else if (i === waypoints.length - 1)
            iconUrl = "https://cdn-icons-png.flaticon.com/512/149/149060.png";
          else
            iconUrl = "https://cdn-icons-png.flaticon.com/512/252/252025.png";

          const icon = L.icon({
            iconUrl,
            iconSize,
            iconAnchor: [iconSize[0] / 2, iconSize[1]],
            popupAnchor: [0, -30]
          });

          const label = i === 0
            ? "🚩 Xuất phát"
            : i === waypoints.length - 1
              ? "🏁 Kết thúc"
              : `📍 Trung điểm ${i + 1}`;

          const popupContent = `
            <div style="text-align: center; min-width: 200px;">
              <div style="font-size: 16px; font-weight: bold; color: ${agent.color}; margin-bottom: 8px;">
                ${agent.name}
              </div>
              <div style="font-size: 14px; margin-bottom: 5px;">
                <strong>${label}</strong>
              </div>
              <div style="font-size: 12px; color: #666; margin-bottom: 8px;">
                Giờ xuất phát: <strong>${agent.time}</strong>
              </div>
              <div style="font-size: 12px; color: #888;">
                Điểm ${i + 1}/${waypoints.length}
              </div>
            </div>
          `;

          const marker = L.marker(wp.latLng, { icon }).bindPopup(popupContent, {
            maxWidth: 250,
            className: 'custom-popup'
          });
          
          // Thêm event listener để đóng popup khác khi mở popup này
          marker.on('click', function() {
            markers.forEach(m => {
              if (m !== marker && m.isPopupOpen()) {
                m.closePopup();
              }
            });
          });
          
          markers.push(marker);
          return marker;
        }
      }).addTo(map);
    }
  }
  // Thông báo kết quả
  if (drewAnyRoute) {
    alert("Vẽ tuyến thành công!");
  } else {
    alert("Không thể vẽ tuyến, cần ít nhất 2 điểm hợp lệ cho mỗi đoàn!");
  }
}
