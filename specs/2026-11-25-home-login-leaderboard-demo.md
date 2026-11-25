# Feature Spec: Đăng nhập từ trang chủ và xếp hạng thử
## User Request
Thêm nút đăng nhập trang chủ Cloudflare demo và hiển thị top khách theo điểm trong tháng, có tài khoản thử dễ nhớ.
## Goal
Dễ thử luồng đăng nhập và xem mẫu bảng xếp hạng trong tài khoản.
## In Scope
- Nút đăng nhập trên trang chủ, dùng màn hình và phiên đăng nhập khách hiện có.
- Tài khoản demo riêng, không liên kết số điện thoại thật, phiên chụp hay quyền admin.
- Bảng xếp hạng theo điểm tháng hiện tại sử dụng dữ liệu minh họa được ghi nhãn rõ ràng.
- Khách thật nhìn thấy trạng thái chưa có dữ liệu điểm, không hiển thị điểm demo thành điểm thực.
## Out Of Scope
- Tính điểm thật, xếp hạng thật, sửa viewer hay GitHub Pages hiện tại.
## Existing Behavior To Preserve
- Đăng nhập/claim khách và quản trị, phiên xem ảnh của khách, trang chủ và viewer.
## Acceptance Criteria
- [ ] Nút đăng nhập hiện rõ trên desktop và mobile.
- [ ] Demo không truy cập được dữ liệu khách hoặc báo cáo admin; khách thật không bị lẫn dữ liệu mẫu.
- [ ] Bảng điểm mẫu hiển thị tháng theo giờ Việt Nam và ghi rõ dữ liệu thử.
- [ ] Kiểm tra đăng nhập, đăng xuất, phân quyền, build và UI.
## Verification Plan
- Test Worker và giao diện với dữ liệu giả, xác nhận bản demo đã cập nhật.
## Rollback
Khôi phục commit, tắt cấu hình tài khoản demo; không đổi dữ liệu vận hành.
