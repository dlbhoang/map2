# Hướng dẫn sử dụng ảnh icon cho Caravan

## Cấu trúc thư mục
```
images/
└── icons/
    ├── person.svg          # Icon người đi bộ
    ├── group.svg           # Icon nhóm người
    ├── family.svg          # Icon gia đình
    ├── students.svg        # Icon học sinh
    ├── tourists.svg        # Icon du lịch
    ├── workers.svg         # Icon công nhân
    ├── soldiers.svg        # Icon bộ đội
    ├── doctors.svg         # Icon bác sĩ
    ├── teachers.svg        # Icon giáo viên
    ├── car.svg             # Icon xe hơi
    ├── taxi.svg            # Icon taxi
    ├── bicycle.svg         # Icon xe đạp
    ├── motorcycle.svg      # Icon xe máy
    ├── bike.svg            # Icon xe điện
    ├── bus.svg             # Icon xe buýt
    ├── truck.svg           # Icon xe tải
    ├── van.svg             # Icon xe tải nhỏ
    ├── delivery.svg        # Icon giao hàng
    ├── ambulance.svg       # Icon cứu thương
    ├── police.svg          # Icon cảnh sát
    ├── fire.svg            # Icon cứu hỏa
    ├── train.svg           # Icon tàu hỏa
    ├── boat.svg            # Icon thuyền
    ├── helicopter.svg      # Icon máy bay trực thăng
    └── plane.svg           # Icon máy bay
```

## Yêu cầu về ảnh
- **Định dạng**: SVG (khuyến nghị) hoặc PNG
- **Kích thước**: 32x32px (tối ưu cho SVG)
- **Nền**: Trong suốt (transparent background)
- **Màu sắc**: Đen trắng hoặc màu sắc phù hợp
- **Chất lượng**: Rõ nét, vector graphics cho SVG

## Cách thêm ảnh mới
1. Đặt file ảnh vào thư mục `images/icons/`
2. Đặt tên file theo quy ước: `tên_icon.png`
3. Cập nhật code trong `caravan.js` nếu cần thêm loại icon mới

## Fallback
Nếu ảnh không tải được, hệ thống sẽ tự động hiển thị emoji tương ứng:
- `person.png` → 🚶
- `car.png` → 🚗
- `bus.png` → 🚌
- v.v.

## Tùy chỉnh
Bạn có thể thay đổi đường dẫn ảnh trong file `caravan.js` tại các biến `iconTypes`:
```javascript
const iconTypes = {
  person: 'images/icons/person.svg',
  car: 'images/icons/car.svg',
  // ... thêm các icon khác
};
```

## Test Icons
Mở file `icon-test.html` để kiểm tra các icon đã được tạo và hoạt động đúng. 