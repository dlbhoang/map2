# Hướng dẫn sử dụng chức năng Quản lý Targets

## Tổng quan
Chức năng quản lý targets cho phép bạn thêm, sửa, xóa và quản lý các điểm mục tiêu trên bản đồ. Các targets này sẽ được sử dụng trong việc tìm kiếm mục tiêu gần tuyến đường.

## Các tính năng chính

### 1. Thêm Target mới
- **Tên target**: Nhập tên mô tả cho target
- **Vĩ độ**: Tọa độ vĩ độ (từ -90 đến 90)
- **Kinh độ**: Tọa độ kinh độ (từ -180 đến 180)
- **Nút "📍 Lấy tọa độ từ bản đồ"**: Click để lấy tọa độ trực tiếp từ bản đồ

### 2. Quản lý Targets
- **Dropdown danh sách**: Chọn target để xem/sửa
- **Nút "✏️ Sửa Target"**: Sửa thông tin target đã chọn
- **Nút "🗑️ Xóa Target"**: Xóa target đã chọn
- **Nút "🗑️ Xóa tất cả Targets"**: Xóa toàn bộ danh sách targets

### 3. Import/Export
- **Nút "📂 Nhập từ File"**: Nhập targets từ file JSON hoặc CSV
- **Nút "💾 Xuất Targets"**: Xuất danh sách targets ra file JSON

## Định dạng file

### JSON Format
```json
{
  "exportInfo": {
    "application": "Ứng dụng Vẽ Tuyến đường",
    "version": "2.0",
    "exportDate": "2024-01-15T10:30:00.000Z",
    "totalTargets": 5
  },
  "targets": [
    {
      "name": "Tên target",
      "coords": [21.0365, 105.8341]
    }
  ]
}
```

### CSV Format
```csv
Name,Latitude,Longitude
Tên target,21.0365,105.8341
```

## Cách sử dụng

### Thêm target thủ công
1. Nhập tên target vào ô "Tên target"
2. Nhập tọa độ vào ô "Vĩ độ" và "Kinh độ"
3. Hoặc click "📍 Lấy tọa độ từ bản đồ" và click vào bản đồ
4. Click "➕ Thêm Target"

### Nhập từ file
1. Chuẩn bị file JSON hoặc CSV theo định dạng mẫu
2. Click "📂 Nhập từ File"
3. Chọn file cần nhập
4. Hệ thống sẽ tự động thêm targets mới và cập nhật targets trùng tên

### Xuất targets
1. Click "💾 Xuất Targets"
2. File JSON sẽ được tải về với đầy đủ thông tin

### Quản lý targets
1. Chọn target từ dropdown "Danh sách Targets"
2. Thông tin target sẽ hiển thị trong form
3. Sử dụng các nút "✏️ Sửa Target" hoặc "🗑️ Xóa Target" để quản lý

## Lưu ý
- Targets được lưu tự động vào localStorage của trình duyệt
- Khi có target trùng tên, hệ thống sẽ hỏi xác nhận cập nhật
- Targets sẽ được sử dụng trong chức năng "🔍 Tìm mục tiêu gần"
- Có thể xuất/nhập để chia sẻ danh sách targets giữa các thiết bị

## File mẫu
- `sample-targets.json`: File JSON mẫu
- `sample-targets.csv`: File CSV mẫu 