# FUTURE PATH AI — Career guidance web app

## Tính năng
- Giao diện tiếng Việt, responsive cho máy tính/điện thoại.
- Hồ sơ cơ bản, tính con số đường đời (chỉ tham khảo/giải trí).
- 50 câu hỏi khám phá sở thích theo 6 nhóm RIASEC.
- Biểu đồ điểm RIASEC.
- Chọn đúng 4 môn thi, trạng thái đăng ký V-ACT, khu vực và ưu tiên.
- Backend có thể gọi ChatGPT (OpenAI API) hoặc Claude (Anthropic API).
- Báo cáo dự phòng hoạt động ngay cả khi chưa cấu hình API.

## Chạy thử
Cần Node.js 18+.

```bash
npm install
cp .env.example .env
# Điền API key trong .env
npm start
```
Mở http://localhost:3000

## Chọn mô hình
Trong `.env`:
- `AI_PROVIDER=openai` để dùng ChatGPT
- `AI_PROVIDER=claude` để dùng Claude

Chỉ cấu hình API key của nhà cung cấp bạn có quyền sử dụng. Không đưa API key vào `public/index.html`, không commit file `.env` lên GitHub.

## Đưa app lên Internet
1. Đẩy thư mục dự án lên GitHub (không đẩy `.env`).
2. Tạo Web Service trên Render hoặc Railway, chọn repo.
3. Build command: `npm install`; Start command: `npm start`.
4. Thêm biến môi trường `OPENAI_API_KEY` hoặc `ANTHROPIC_API_KEY`, `AI_PROVIDER`, và model tương ứng trong trang quản trị hosting.
5. Deploy; dùng URL HTTPS do nền tảng cấp để chia sẻ.

GitHub Pages chỉ host HTML tĩnh, không chạy được backend giữ API key. Vì vậy cần host backend như Render/Railway để AI hoạt động an toàn.

## Phạm vi và giới hạn
- RIASEC là công cụ khám phá sở thích, không phải bài kiểm tra tâm lý lâm sàng.
- Thần số học không có bằng chứng khoa học đủ tin cậy để dự báo nghề nghiệp. Không dùng nó để quyết định ngành.
- Dữ liệu trường/ngành, tổ hợp xét tuyển, học phí, điểm chuẩn và chấp nhận V-ACT phải được xác minh theo đề án tuyển sinh từng năm trên website chính thức. Bản khởi tạo yêu cầu AI nêu nguồn chính thức, nhưng người dùng vẫn cần kiểm tra thủ công.
- Không thu thập CCCD, địa chỉ nhà hoặc dữ liệu nhạy cảm. Trước khi triển khai cho học sinh, cần bổ sung thông báo quyền riêng tư, thời hạn lưu trữ và cơ chế xóa dữ liệu.
- Bản hiện tại chưa có cơ sở dữ liệu tuyển sinh đã kiểm chứng, đăng nhập, lưu hồ sơ hay quản trị nội dung.
