# Feature Spec: Chi tiết bán hàng theo ngày
## User Request
Bấm ngày tại bảng tổng hợp bán hàng online để xổ danh sách từng key, tên khách, loại, giá và giảm giá tương tự /overview.
## Goal
Admin xem các dòng bán thuộc ngày đã chọn; tổng tiền khớp bảng hiện tại.
## In Scope
- API admin chỉ đọc chi tiết từ snapshot hoàn chỉnh; phân trang, xử lý snapshot cũ chưa có trường mới.
- Đồng bộ tên khách, mô tả gói, chương trình giảm giá nếu có và mã key được che; không lưu mã kích hoạt đầy đủ hay số điện thoại.
- Nút xổ đóng mở, trạng thái tải/lỗi, hiển thị tốt trên mobile.
## Out Of Scope
- Thay đổi quy trình thu ngân, tạo/sửa/sử dụng key, tính điểm và trang chủ.
## Existing Behavior To Preserve
- Định nghĩa ngày bán, tiền thực thu, bộ lọc, đăng nhập admin, đồng bộ an toàn và các chỉnh sửa chưa commit.
## Acceptance Criteria
- [ ] Chỉ admin truy cập chi tiết, không lộ mã key gốc hay dữ liệu không cần thiết.
- [ ] Số dòng và số tiền khớp tổng hợp theo ngày; hiển thị rõ thiếu dữ liệu cũ và giá ước tính.
- [ ] Bấm ngày mở/đóng dễ dùng trên desktop và mobile; danh sách dài phân trang.
- [ ] Đồng bộ cũ không ngừng trước khi thay server; snapshot lỗi không được công bố.
## Verification Plan
- [ ] Test collector masking, xác thực API, ngày và phân trang, tổng tiền; build và thử UI dữ liệu giả.
- [ ] Sau khi triển khai đối chiếu tổng hợp, số dòng và thời gian đồng bộ thực, không in thông tin khách.
## Rollback
Khôi phục commit báo cáo và collector từ .codex-backups/pre-daily-report-*.
