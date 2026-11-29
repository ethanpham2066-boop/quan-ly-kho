# Quản lý kho (Supabase, nhiều người dùng chung)

## File
- kho/index.html, kho/style.css, kho/app.js : giao diện web
- kho/config.js : URL và key Supabase (chỉ file này chứa key)
- schema.sql : cấu trúc bảng đầy đủ (dùng khi làm lại trên project Supabase mới)

## Cài đặt
1. Supabase > Project Settings > API Keys > copy Publishable key (sb_publishable_...).
2. Mở kho/config.js, dán key vào SUPABASE_KEY (và đổi SUPABASE_URL nếu dùng project khác).
3. Mở index.html, tạo tài khoản, tạo kho đầu tiên (bạn là chủ kho).
4. Thêm nhân viên: nhân viên tự tạo tài khoản trước, rồi chủ kho nhập email họ ở mục Thành viên.

## Phân quyền
- Chủ kho: mọi thứ, gồm xóa hàng và thêm/gỡ nhân viên.
- Nhân viên: xem, thêm, nhập, xuất, sửa hàng. Mọi thay đổi đều ghi tên người làm.

## Đưa lên mạng
GitHub Pages: Settings > Pages > nhánh main. Sau đó thêm địa chỉ web vào
Supabase > Authentication > URL Configuration > Site URL.

## Bảo mật
Chỉ dùng Publishable key trong file. Không dán service_role hay secret key.