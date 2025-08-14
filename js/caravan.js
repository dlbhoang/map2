// Tính năng đoàn người di chuyển với vệt đường sống động
class CaravanAnimation {
      constructor(map) {
    this.map = map;
    this.caravanMarkers = []; // Mảng các marker đoàn người
    this.caravanTrail = []; // Vệt của đoàn người
    this.caravanPolyline = null; // Polyline của vệt đoàn người
    this.isCaravanMoving = false; // Trạng thái di chuyển
    this.caravanSpeed = 1000; // Tốc độ di chuyển (ms)
    this.caravanSize = 1; // Số lượng người trong đoàn (luôn luôn 1)
    this.caravanColor = '#ff6b35'; // Màu của đoàn người
    this.caravanTrailColor = '#ff6b35'; // Màu vệt
    this.caravanTrailWidth = 4; // Độ rộng vệt
    this.caravanCurrentIndex = 0; // Vị trí hiện tại trong tuyến đường
    this.caravanInterval = null; // Interval cho animation
    this.currentRoute = []; // Tuyến đường hiện tại
    this.trailOpacity = 0.8; // Độ trong suốt của vệt
    this.trailFadeTime = 5000; // Thời gian vệt mờ dần (ms)
    this.caravanIconType = 'person'; // Loại icon đoàn mặc định
    this.movingIcon = null; // Icon di chuyển theo tuyến đường
    this.movingIconMarker = null; // Marker của icon di chuyển
    
    // Tính năng vẽ tuyến đường theo thời gian thực
    this.realTimeDrawing = false; // Chế độ vẽ theo thời gian thực
    this.realTimeRoute = []; // Tuyến đường được vẽ theo thời gian thực
    this.realTimePolyline = null; // Polyline của tuyến đường thời gian thực
    this.realTimeMarkers = []; // Markers của tuyến đường thời gian thực
    this.realTimeColor = '#ffc107'; // Màu tuyến đường thời gian thực
    
    // Hệ thống màu sắc đa dạng cho các tuyến đường
    this.routeColors = [
      '#FF6B35', // Cam đỏ
      '#4ECDC4', // Xanh ngọc
      '#45B7D1', // Xanh dương
      '#96CEB4', // Xanh lá
      '#FFEAA7', // Vàng
      '#DDA0DD', // Tím nhạt
      '#98D8C8', // Xanh mint
      '#F7DC6F', // Vàng đậm
      '#BB8FCE', // Tím
      '#85C1E9', // Xanh bầu trời
      '#F8C471', // Cam nhạt
      '#82E0AA', // Xanh lá nhạt
      '#F1948A', // Hồng
      '#85C1E9', // Xanh dương nhạt
      '#FAD7A0', // Vàng cam
      '#D7BDE2', // Tím nhạt
      '#A9DFBF', // Xanh lá nhạt
      '#F9E79F', // Vàng nhạt
      '#D5A6BD', // Hồng nhạt
      '#A2D9CE'  // Xanh ngọc nhạt
    ];
    this.currentColorIndex = 0; // Chỉ số màu hiện tại
  }
  
    // Tạo biểu tượng đoàn người với hiệu ứng đẹp mắt
    createCaravanMarker(coords, index = 0) {
      console.log(`Tạo marker ${index + 1} tại:`, coords);
      
      const iconHTML = this.createCaravanIconHTML(index);
      console.log(`HTML cho marker ${index + 1}:`, iconHTML);
      
    const caravanIcon = L.divIcon({
      className: 'caravan-marker',
      html: iconHTML,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
      
      const caravanMarker = L.marker(coords, { icon: caravanIcon }).addTo(this.map);
      
      console.log(`Marker ${index + 1} đã được thêm vào map:`, caravanMarker);
      
      // Thêm popup cho đoàn người
      caravanMarker.bindPopup(`
        <div style="min-width: 250px; padding: 10px;">
          <h4 style="margin: 0 0 10px 0; color: ${this.caravanColor}; font-size: 15px; 
                     border-bottom: 2px solid ${this.caravanColor}; padding-bottom: 5px;">
            ${this.getCaravanIconTypeName()} ${index + 1}
          </h4>
          <p style="margin: 6px 0; font-size: 12px;"><strong>Loại:</strong> ${this.getCaravanIconTypeName()}</p>
          <p style="margin: 6px 0; font-size: 12px;"><strong>Vị trí:</strong> ${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}</p>
          <p style="margin: 6px 0; font-size: 12px;"><strong>Trạng thái:</strong> ${this.isCaravanMoving ? 'Đang di chuyển' : 'Đứng yên'}</p>
          <p style="margin: 6px 0; font-size: 12px;"><strong>Tiến độ:</strong> ${this.caravanCurrentIndex + 1}/${this.currentRoute.length}</p>
          <p style="margin: 6px 0; font-size: 12px;"><strong>Vệt:</strong> ${this.caravanTrail.length} điểm</p>
          <div style="margin-top: 10px; padding: 8px; background: #fff3e0; border-radius: 4px; 
                      font-size: 11px; color: #e65100; border-left: 4px solid ${this.caravanColor};">
            <strong>💡 Thông tin:</strong><br>
            • 1 ${this.getCaravanIconTypeName().toLowerCase()}<br>
            • Đang di chuyển theo tuyến đường<br>
            • Tạo vệt đường phía sau<br>
            • Sử dụng nút "🚶 Bắt đầu đoàn" để bắt đầu
          </div>
        </div>
      `);
      
      return caravanMarker;
    }
  
      // Điều chỉnh độ sáng màu
  adjustBrightness(color, percent) {
    const num = parseInt(color.replace("#",""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
  }

  // Lấy màu tiếp theo cho tuyến đường
  getNextRouteColor() {
    const color = this.routeColors[this.currentColorIndex];
    this.currentColorIndex = (this.currentColorIndex + 1) % this.routeColors.length;
    return color;
  }

  // Đặt màu cho tuyến đường hiện tại
  setRouteColor(color) {
    this.caravanColor = color;
    this.caravanTrailColor = color;
    this.realTimeColor = color;
  }
  
    // Tạo đoàn người
    createCaravan(startPoint) {
      this.clearCaravan();
      
      console.log('Tạo đoàn người tại:', startPoint);
      console.log('Số lượng người:', this.caravanSize);
      console.log('Loại icon:', this.caravanIconType);
      
          // Tạo marker cho đoàn người (chỉ 1 người)
    const marker = this.createCaravanMarker(startPoint, 0);
    
    if (marker) {
      this.caravanMarkers.push(marker);
      console.log('Đã tạo marker tại:', startPoint);
    } else {
      console.error('Lỗi tạo marker');
    }
      
      console.log('Tổng số marker đã tạo:', this.caravanMarkers.length);
      return this.caravanMarkers;
    }
  
        // Tạo đường kẻ đơn giản theo tuyến đường
  addTrailPoint(coords) {
    // Không thêm vào vệt nữa, chỉ vẽ đường kẻ đơn giản
    if (this.currentRoute && this.currentRoute.length > 0) {
      this.drawSimpleRoute();
    }
  }
  
  // Vẽ đường kẻ đơn giản theo tuyến đường
  drawSimpleRoute() {
    // Xóa đường cũ nếu có
    if (this.caravanPolyline) {
      this.map.removeLayer(this.caravanPolyline);
    }
    
    if (this.currentRoute && this.currentRoute.length >= 2) {
      // Tạo đường kẻ đơn giản theo tuyến đường gốc
      this.caravanPolyline = L.polyline(this.currentRoute, {
        color: this.caravanTrailColor,
        weight: 3,
        opacity: 0.7,
        dashArray: '5, 5', // Tạo đường đứt nét
        smoothFactor: 1
      }).addTo(this.map);
      
      // Thêm popup cho đường kẻ
      this.caravanPolyline.bindPopup(`
        <div style="min-width: 280px; padding: 12px;">
          <h4 style="margin: 0 0 12px 0; color: ${this.caravanTrailColor}; border-bottom: 2px solid ${this.caravanTrailColor}; padding-bottom: 6px;">
            🛤️ Tuyến đường đoàn
          </h4>
          <p style="margin: 8px 0; font-size: 13px;"><strong>📏 Độ dài:</strong> ${this.currentRoute.length} điểm</p>
          <p style="margin: 8px 0; font-size: 13px;"><strong>🎨 Màu sắc:</strong> <span style="color: ${this.caravanTrailColor}; font-weight: bold;">${this.caravanTrailColor}</span></p>
          <p style="margin: 8px 0; font-size: 13px;"><strong>📐 Độ rộng:</strong> 3px</p>
          <p style="margin: 8px 0; font-size: 13px;"><strong>🚶 Số người:</strong> 1 người</p>
          <div style="margin-top: 12px; padding: 10px; background: #fff3e0; border-radius: 5px; font-size: 12px; color: #e65100; border-left: 4px solid ${this.caravanTrailColor};">
            <strong>💡 Thông tin:</strong><br>
            • Đường kẻ đơn giản theo tuyến đường<br>
            • Không che đi đường khác<br>
            • Hiển thị lộ trình di chuyển<br>
            • Đường đứt nét để phân biệt
          </div>
        </div>
      `);
    }
  }
  
      // Bắt đầu di chuyển đoàn người theo tuyến đường
  startCaravanMovement(route) {
    if (this.caravanMarkers.length === 0) {
      console.error('Chưa có đoàn người!');
      return;
    }
    
    if (route.length < 2) {
      console.error('Tuyến đường quá ngắn!');
      return;
    }
    
    // Tự động gán màu mới cho tuyến đường này
    const newColor = this.getNextRouteColor();
    this.setRouteColor(newColor);
    console.log(`Tuyến đường mới với màu: ${newColor}`);
    
    this.currentRoute = route;
    this.caravanCurrentIndex = 0;
    this.isCaravanMoving = true;
    
    // Vẽ đường kẻ đơn giản theo tuyến đường
    this.drawSimpleRoute();
    
    // Không tạo icon di chuyển riêng; chỉ sử dụng marker chính
    
    // Di chuyển đoàn người đến điểm đầu
    const startPoint = route[0];
    this.moveCaravanToPoint(startPoint);
    
    // Bắt đầu animation di chuyển mượt mà
    this.startSmoothMovement();
  }
  
    // Bật/tắt chế độ vẽ tuyến đường theo thời gian thực
    toggleRealTimeDrawing() {
      this.realTimeDrawing = !this.realTimeDrawing;
      console.log('Chế độ vẽ theo thời gian thực:', this.realTimeDrawing ? 'BẬT' : 'TẮT');
      
      if (this.realTimeDrawing) {
        // Bắt đầu chế độ vẽ theo thời gian thực
        this.startRealTimeDrawing();
      } else {
        // Dừng chế độ vẽ theo thời gian thực
        this.stopRealTimeDrawing();
      }
    }
  
      // Bắt đầu chế độ vẽ theo thời gian thực
  startRealTimeDrawing() {
    this.realTimeRoute = [];
    this.clearRealTimeRoute();
    
    // Gán màu mới cho tuyến đường thời gian thực
    const newColor = this.getNextRouteColor();
    this.realTimeColor = newColor;
    console.log('Bắt đầu vẽ tuyến đường theo thời gian thực với màu:', newColor);
  }
  
    // Dừng chế độ vẽ theo thời gian thực
    stopRealTimeDrawing() {
      console.log('Dừng vẽ tuyến đường theo thời gian thực');
    }
  
      // Xóa tuyến đường thời gian thực
  clearRealTimeRoute() {
    if (this.realTimePolyline) {
      this.map.removeLayer(this.realTimePolyline);
      this.realTimePolyline = null;
    }
    
    this.realTimeRoute = [];
  }
  
      // Thêm điểm vào tuyến đường thời gian thực
  addRealTimePoint(point) {
    if (!this.realTimeDrawing) return;
    
    this.realTimeRoute.push(point);
    console.log('Thêm điểm vào tuyến đường thời gian thực:', point);
    
    // Chỉ cập nhật polyline, không vẽ điểm tròn
    this.updateRealTimePolyline();
  }

  // Cập nhật polyline tuyến đường thời gian thực
  updateRealTimePolyline() {
    if (this.realTimeRoute.length < 2) return;
    
    // Xóa polyline cũ
    if (this.realTimePolyline) {
      this.map.removeLayer(this.realTimePolyline);
    }
    
    // Tạo polyline mới - chỉ đường kẻ, không có điểm tròn
    this.realTimePolyline = L.polyline(this.realTimeRoute, {
      color: this.realTimeColor,
      weight: 6,
      opacity: 0.9,
      smoothFactor: 1
      // Không có dashArray để tạo nét liền
    }).addTo(this.map);
    
    // Thêm popup cho đường kẻ thời gian thực
    this.realTimePolyline.bindPopup(`
      <div style="min-width: 250px; padding: 10px;">
        <h4 style="margin: 0 0 10px 0; color: ${this.realTimeColor}; border-bottom: 2px solid ${this.realTimeColor}; padding-bottom: 5px;">
          🛤️ Tuyến đường thời gian thực
        </h4>
        <p style="margin: 6px 0; font-size: 12px;"><strong>📏 Độ dài:</strong> ${this.realTimeRoute.length} điểm</p>
        <p style="margin: 6px 0; font-size: 12px;"><strong>🎨 Màu sắc:</strong> <span style="color: ${this.realTimeColor}; font-weight: bold;">${this.realTimeColor}</span></p>
        <p style="margin: 6px 0; font-size: 12px;"><strong>📐 Độ rộng:</strong> 6px</p>
        <div style="margin-top: 10px; padding: 8px; background: #fff3e0; border-radius: 4px; font-size: 11px; color: #e65100; border-left: 4px solid ${this.realTimeColor};">
          <strong>💡 Thông tin:</strong><br>
          • Đường kẻ được vẽ theo thời gian thực<br>
          • Không có điểm tròn, chỉ đường kẻ đơn giản<br>
          • Nét liền đậm để dễ nhìn<br>
          • Tự động cập nhật khi di chuyển
        </div>
      </div>
    `);
  }
  
    // Cập nhật tuyến đường mới cho đoàn người đang di chuyển
    updateRoute(newRoute) {
      if (!this.isCaravanMoving) {
        console.log('Đoàn người không đang di chuyển, không thể cập nhật tuyến đường');
        return;
      }
      
      if (newRoute.length < 2) {
        console.error('Tuyến đường mới quá ngắn!');
        return;
      }
      
      console.log('Cập nhật tuyến đường mới:', newRoute);
      
      // Lưu tuyến đường mới
      this.currentRoute = newRoute;
      
      // Tìm điểm gần nhất trên tuyến đường mới với vị trí hiện tại
      const currentPosition = this.getCaravanPosition();
      if (currentPosition) {
        let closestIndex = 0;
        let minDistance = Infinity;
        
        for (let i = 0; i < newRoute.length; i++) {
          const distance = this.calculateDistance(currentPosition, newRoute[i]);
          if (distance < minDistance) {
            minDistance = distance;
            closestIndex = i;
          }
        }
        
        // Cập nhật vị trí hiện tại trên tuyến đường mới
        this.caravanCurrentIndex = Math.max(0, closestIndex - 1);
        
        console.log(`Đã cập nhật vị trí hiện tại: index ${this.caravanCurrentIndex} trên tuyến đường mới`);
      }
    }
  
    // Tính khoảng cách giữa hai điểm
    calculateDistance(point1, point2) {
      const lat1 = point1[0] || point1.lat;
      const lng1 = point1[1] || point1.lng;
      const lat2 = point2[0] || point2.lat;
      const lng2 = point2[1] || point2.lng;
      
      const dx = lng2 - lng1;
      const dy = lat2 - lat1;
      return Math.sqrt(dx * dx + dy * dy);
    }
  
    // Di chuyển mượt mà giữa các điểm
    startSmoothMovement() {
      if (this.caravanCurrentIndex >= this.currentRoute.length - 1) {
        this.stopCaravanMovement();
        return;
      }
  
      const currentPoint = this.currentRoute[this.caravanCurrentIndex];
      const nextPoint = this.currentRoute[this.caravanCurrentIndex + 1];
      
      // Tính toán hướng di chuyển
      const dx = nextPoint[1] - currentPoint[1]; // longitude difference
      const dy = nextPoint[0] - currentPoint[0]; // latitude difference
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Số bước di chuyển mượt mà (càng nhiều bước càng mượt)
      const steps = Math.max(10, Math.floor(distance * 10000)); // Tối thiểu 10 bước
      const stepDuration = this.caravanSpeed / steps;
      
      let currentStep = 0;
      
      const smoothInterval = setInterval(() => {
        if (!this.isCaravanMoving) {
          clearInterval(smoothInterval);
          return;
        }
        
        currentStep++;
        
        if (currentStep >= steps) {
          // Đã đến điểm tiếp theo
          this.caravanCurrentIndex++;
        this.moveCaravanToPoint(nextPoint);
          
          clearInterval(smoothInterval);
          
          // Tiếp tục với điểm tiếp theo
          setTimeout(() => {
            if (this.isCaravanMoving) {
              this.startSmoothMovement();
            }
          }, 50); // Tạm dừng ngắn giữa các điểm
          
          return;
        }
        
        // Tính toán vị trí trung gian
        const progress = currentStep / steps;
        const currentLat = currentPoint[0] + (dy * progress);
        const currentLng = currentPoint[1] + (dx * progress);
        
        // Di chuyển đoàn người đến vị trí trung gian
        this.moveCaravanToPoint([currentLat, currentLng]);
        
      }, stepDuration);
    }
  
    // Di chuyển đoàn người đến điểm cụ thể với hiệu ứng mượt mà
    moveCaravanToPoint(point) {
      const targetLatLng = L.latLng(point[0], point[1]);
      
      // Thêm điểm vào tuyến đường thời gian thực nếu đang bật
      if (this.realTimeDrawing) {
        this.addRealTimePoint(point);
      }
      
          // Di chuyển người trong đoàn với hiệu ứng mượt mà (chỉ 1 người)
    const marker = this.caravanMarkers[0];
    if (marker) {
      // Thêm hiệu ứng transition mượt mà
      if (marker.getElement()) {
        marker.getElement().style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        // Thêm hiệu ứng bounce nhẹ
        marker.getElement().style.transform += ' scale(1.05)';
        setTimeout(() => {
          if (marker.getElement()) {
            marker.getElement().style.transform = marker.getElement().style.transform.replace(' scale(1.05)', '');
          }
        }, 200);
      }
      
      marker.setLatLng(targetLatLng);
      
      // Không thêm điểm vào vệt nữa, đường kẻ đã được vẽ sẵn
    }
    }
  
    // Dừng di chuyển đoàn người
    stopCaravanMovement() {
      this.isCaravanMoving = false;
      if (this.caravanInterval) {
        clearInterval(this.caravanInterval);
        this.caravanInterval = null;
      }
      
    // Không sử dụng icon di chuyển riêng
    }
  
  // Không cần icon di chuyển riêng nữa
  createMovingIcon() {}
  
  
  // Không cần cập nhật icon di chuyển riêng nữa
  updateMovingIcon(point) {}
  
  
  // Không còn icon di chuyển riêng để xóa
  removeMovingIcon() {}
  
    // Xóa đoàn người
    clearCaravan() {
      this.stopCaravanMovement();
      
      // Xóa các marker
      this.caravanMarkers.forEach(marker => {
        this.map.removeLayer(marker);
      });
      this.caravanMarkers = [];
      
      // Xóa vệt
      if (this.caravanPolyline) {
        this.map.removeLayer(this.caravanPolyline);
        this.caravanPolyline = null;
      }
      this.caravanTrail = [];
      
      // Xóa icon di chuyển
      this.removeMovingIcon();
    }
  
    // Thay đổi màu đoàn người
    setCaravanColor(color) {
      this.caravanColor = color;
      this.caravanTrailColor = color;
      this.updateTrail();
    }
  
      // Thay đổi số lượng người (luôn luôn 1)
  setCaravanSize(size) {
    this.caravanSize = 1; // Bỏ qua tham số size, luôn đặt là 1
    console.log('Số lượng người đã được cố định là 1');
  }
  
    // Thay đổi loại icon đoàn
    setCaravanIconType(iconType) {
      this.caravanIconType = iconType;
    }
  
    // Tạo lại đoàn người với icon đơn giản
    recreateCaravanSimple() {
      if (this.caravanMarkers.length === 0) {
        console.log('Không có đoàn người để tạo lại');
        return;
      }
      
      const currentPosition = this.getCaravanPosition();
      if (!currentPosition) {
        console.log('Không lấy được vị trí hiện tại');
        return;
      }
      
      console.log('Tạo lại đoàn người với icon đơn giản tại:', currentPosition);
      
      // Xóa đoàn cũ
      this.clearCaravan();
      
      // Tạo lại với icon đơn giản
      const startPoint = L.latLng(currentPosition[0], currentPosition[1]);
      this.createCaravan(startPoint);
      
      console.log('Đã tạo lại đoàn người');
    }
  
      // Tạo đoàn người với icon cực kỳ đơn giản (chỉ 1 người)
  createCaravanUltraSimple() {
    this.clearCaravan();
    
    const center = this.map.getCenter();
    console.log('Tạo đoàn người cực kỳ đơn giản tại:', center);
    
    // Tạo marker với icon cực kỳ đơn giản (chỉ 1 người)
    const simpleIcon = L.divIcon({
      className: 'simple-caravan-marker',
      html: `<div style="width: 45px; height: 45px; background: ${this.caravanColor}; border-radius: 50%; border: 4px solid white; display: flex; align-items: center; justify-content: center; color: white; font-size: 18px; font-weight: bold; box-shadow: 0 6px 20px rgba(0,0,0,0.6);">1</div>`,
      iconSize: [45, 45],
      iconAnchor: [22, 22]
    });
    
    const marker = L.marker(center, { 
      icon: simpleIcon
    }).addTo(this.map);
    
    this.caravanMarkers.push(marker);
    console.log('Đã tạo marker đơn giản với màu', this.caravanColor);
    
    console.log('Tổng số marker đơn giản:', this.caravanMarkers.length);
  }
  
  // Tạo HTML cho icon đoàn - chỉ 1 icon, không có vòng ngoài
    createCaravanIconHTML(index) {
    const iconTypes = {
      person: 'images/icons/person.svg',
      group: 'images/icons/group.svg',
      family: 'images/icons/family.svg',
      students: 'images/icons/students.svg',
      tourists: 'images/icons/tourists.svg',
      workers: 'images/icons/workers.svg',
      soldiers: 'images/icons/soldiers.svg',
      doctors: 'images/icons/doctors.svg',
      teachers: 'images/icons/teachers.svg',
      car: 'images/icons/car.svg',
      taxi: 'images/icons/taxi.svg',
      bicycle: 'images/icons/bicycle.svg',
      motorcycle: 'images/icons/motorcycle.svg',
      bike: 'images/icons/bike.svg',
      bus: 'images/icons/bus.svg',
      truck: 'images/icons/truck.svg',
      van: 'images/icons/van.svg',
      delivery: 'images/icons/delivery.svg',
      ambulance: 'images/icons/ambulance.svg',
      police: 'images/icons/police.svg',
      fire: 'images/icons/fire.svg',
      train: 'images/icons/train.svg',
      boat: 'images/icons/boat.svg',
      helicopter: 'images/icons/helicopter.svg',
      plane: 'images/icons/plane.svg'
    };

    const iconSrc = iconTypes[this.caravanIconType] || 'images/icons/person.svg';
    const label = this.getCaravanIconTypeName();

    // Chỉ trả về 1 img 32x32, không có vòng ngoài
    return `
      <div style="
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
      ">
        <img src="${iconSrc}" alt="${label}" style="width: 100%; height: 100%; object-fit: contain;" onerror="this.style.display='none'; this.parentElement.innerHTML='🚶';">
      </div>
    `;
  }
  
    // Lấy tên loại icon đoàn
    getCaravanIconTypeName() {
      const typeNames = {
        person: 'Đoàn',
        group: 'Nhóm',
        family: 'Gia đình',
        students: 'Học sinh',
        tourists: 'Du lịch',
        workers: 'Công nhân',
        soldiers: 'Bộ đội',
        doctors: 'Bác sĩ',
        teachers: 'Giáo viên',
        car: 'Xe',
        taxi: 'Taxi',
        bicycle: 'Xe đạp',
        motorcycle: 'Xe máy',
        bike: 'Xe điện',
        bus: 'Xe buýt',
        truck: 'Xe tải',
        van: 'Xe tải nhỏ',
        delivery: 'Giao hàng',
        ambulance: 'Cứu thương',
        police: 'Cảnh sát',
        fire: 'Cứu hỏa',
        train: 'Tàu hỏa',
        boat: 'Thuyền',
        helicopter: 'Máy bay trực thăng',
        plane: 'Máy bay'
      };
      return typeNames[this.caravanIconType] || 'Đoàn';
    }
  
    // Thay đổi tốc độ di chuyển
    setCaravanSpeed(speed) {
      this.caravanSpeed = speed;
    }
  
      // Lấy thông tin đoàn người
  getCaravanInfo() {
    return {
      isMoving: this.isCaravanMoving,
      size: 1, // Luôn luôn 1 người
      color: this.caravanColor,
      speed: this.caravanSpeed,
      trailLength: this.caravanTrail.length,
      currentIndex: this.caravanCurrentIndex,
      routeLength: this.currentRoute.length
    };
  }
  
    // Lấy vị trí hiện tại của đoàn người (vị trí người đầu tiên)
    getCaravanPosition() {
      if (this.caravanMarkers.length > 0) {
        const firstMarker = this.caravanMarkers[0];
        const latLng = firstMarker.getLatLng();
        return [latLng.lat, latLng.lng];
      }
      return null;
    }
  
    // Hàm test để kiểm tra icon có hiển thị không
    testCaravanDisplay() {
      console.log('=== TEST CARAVAN DISPLAY ===');
      console.log('Số marker hiện tại:', this.caravanMarkers.length);
      
      this.caravanMarkers.forEach((marker, index) => {
        console.log(`Marker ${index + 1}:`, marker);
        console.log(`- Vị trí:`, marker.getLatLng());
        console.log(`- Element:`, marker.getElement());
        console.log(`- Icon:`, marker.getIcon());
        
        if (marker.getElement()) {
          console.log(`- Element style:`, marker.getElement().style);
          console.log(`- Element HTML:`, marker.getElement().innerHTML);
        }
      });
      
      // Tạo một marker test đơn giản
      const testIcon = L.divIcon({
        className: 'test-marker',
        html: '<div style="width: 45px; height: 45px; background: red; border-radius: 50%; border: 4px solid white; display: flex; align-items: center; justify-content: center; color: white; font-size: 18px; font-weight: bold; box-shadow: 0 6px 20px rgba(0,0,0,0.6);">TEST</div>',
        iconSize: [45, 45],
        iconAnchor: [22, 22]
      });
      
      const testMarker = L.marker(this.map.getCenter(), { icon: testIcon }).addTo(this.map);
      console.log('Test marker đã tạo:', testMarker);
      
      // Tạo thêm một marker test với emoji
      const testIcon2 = L.divIcon({
        className: 'test-marker',
        html: '<div style="width: 45px; height: 45px; background: blue; border-radius: 50%; border: 4px solid white; display: flex; align-items: center; justify-content: center; color: white; font-size: 22px; box-shadow: 0 6px 20px rgba(0,0,0,0.6);">🚶</div>',
        iconSize: [45, 45],
        iconAnchor: [22, 22]
      });
      
      const center = this.map.getCenter();
      const testMarker2 = L.marker([center.lat + 0.001, center.lng], { icon: testIcon2 }).addTo(this.map);
      console.log('Test marker 2 đã tạo:', testMarker2);
      
      // Xóa test marker sau 5 giây
      setTimeout(() => {
        this.map.removeLayer(testMarker);
        this.map.removeLayer(testMarker2);
        console.log('Test markers đã xóa');
      }, 5000);
    }
  }
  
  // Thêm CSS cho hiệu ứng pulse và animation mượt mà
  const style = document.createElement('style');
  style.textContent = `
    @keyframes caravanPulse {
      0% { 
        transform: scale(1) rotate(0deg);
        filter: brightness(1);
      }
      25% { 
        transform: scale(1.05) rotate(1deg);
        filter: brightness(1.1);
      }
      50% { 
        transform: scale(1.1) rotate(0deg);
        filter: brightness(1.2);
      }
      75% { 
        transform: scale(1.05) rotate(-1deg);
        filter: brightness(1.1);
      }
      100% { 
        transform: scale(1) rotate(0deg);
        filter: brightness(1);
      }
    }
    
    @keyframes movingCaravanPulse {
      0% { 
        transform: scale(1);
        box-shadow: 0 6px 20px rgba(0,0,0,0.5);
        filter: brightness(1);
      }
      25% { 
        transform: scale(1.1);
        box-shadow: 0 8px 25px rgba(0,0,0,0.6);
        filter: brightness(1.1);
      }
      50% { 
        transform: scale(1.2);
        box-shadow: 0 10px 30px rgba(0,0,0,0.7);
        filter: brightness(1.2);
      }
      75% { 
        transform: scale(1.1);
        box-shadow: 0 8px 25px rgba(0,0,0,0.6);
        filter: brightness(1.1);
      }
      100% { 
        transform: scale(1);
        box-shadow: 0 6px 20px rgba(0,0,0,0.5);
        filter: brightness(1);
      }
    }
    
    @keyframes caravanFloat {
      0%, 100% { 
        transform: translateY(0px);
      }
      50% { 
        transform: translateY(-3px);
      }
    }
    
    @keyframes caravanGlow {
      0%, 100% { 
        box-shadow: 0 6px 20px rgba(0,0,0,0.4);
      }
      50% { 
        box-shadow: 0 8px 25px rgba(0,0,0,0.6), 0 0 15px rgba(255,107,53,0.3);
      }
    }
    
    .caravan-marker {
      z-index: 1001 !important;
      pointer-events: auto !important;
      position: relative !important;
      display: block !important;
      visibility: visible !important;
    }
    
    .caravan-marker:hover {
      transform: scale(1.1);
    }
    
    .caravan-marker div {
      display: block !important;
      visibility: visible !important;
      position: relative !important;
    }
    
  .caravan-marker img {
    display: block !important;
  }
    
    .moving-caravan-icon {
      z-index: 1000 !important;
      animation: movingCaravanPulse 1.5s infinite ease-in-out;
    }
    
    .moving-caravan-icon div {
      transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    
    .moving-caravan-icon:hover div {
      transform: scale(1.3);
      box-shadow: 0 12px 35px rgba(0,0,0,0.8);
      filter: brightness(1.2);
    }
    
    /* Hiệu ứng trail mượt mà */
    .caravan-trail {
      transition: all 0.3s ease-in-out;
    }
    
    /* Hiệu ứng bounce cho marker */
    .caravan-bounce {
      animation: caravanBounce 0.6s ease-out;
    }
    
    @keyframes caravanBounce {
      0% { transform: scale(1); }
      50% { transform: scale(1.2); }
      100% { transform: scale(1); }
    }
    
    
    
    .test-marker {
      z-index: 1002 !important;
      pointer-events: auto !important;
    }
    
    .simple-caravan-marker {
      z-index: 1001 !important;
      pointer-events: auto !important;
      position: relative !important;
      display: block !important;
      visibility: visible !important;
    }
    
    .simple-caravan-marker div {
      display: block !important;
      visibility: visible !important;
    }
  `;
  document.head.appendChild(style);
  
  // Export class để sử dụng
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CaravanAnimation;
  } 
  