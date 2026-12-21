# THE LAST CLUE — Next.js starter

Bản giao diện thử nghiệm theo phong cách hồ sơ trinh thám cổ điển, tiếng Việt.

## Chạy trên máy Mac

1. Cài Node.js bản LTS: https://nodejs.org/
2. Giải nén thư mục dự án.
3. Mở Terminal tại thư mục dự án và chạy:

```bash
npm install
npm run dev
```

4. Mở http://localhost:3000

## Triển khai Vercel

1. Đưa toàn bộ thư mục dự án lên một GitHub repository.
2. Vào https://vercel.com/new và Import repository.
3. Framework preset: Next.js.
4. Deploy. Với bản demo, chưa cần biến môi trường.

## Kết nối Airtable

Tạo Airtable Personal Access Token có quyền phù hợp, lấy Base ID, sau đó thêm các biến trong Vercel → Project → Settings → Environment Variables:

- `AIRTABLE_TOKEN`
- `AIRTABLE_BASE_ID`
- `AIRTABLE_TABLE_CASES` (mặc định `Cases`)
- `AIRTABLE_TABLE_EVIDENCE` (mặc định `Evidence`)
- `AIRTABLE_TABLE_SUSPECTS` (mặc định `Suspects`)
- `AIRTABLE_TABLE_TESTIMONIES` (mặc định `Testimonies`)
- `AIRTABLE_TABLE_LOCATIONS` (mặc định `Locations`)
- `AIRTABLE_TABLE_VERDICTS` (mặc định `Verdicts`)

Không đặt token dưới tên `NEXT_PUBLIC_*`. Không commit file `.env.local`.

## Trạng thái tính năng

Đã có:
- Giao diện trang chủ, hồ sơ CASE 001, chứng cứ, nghi phạm, lời khai, phiếu kết luận.
- Tạo mã phòng demo.
- API route mẫu để đọc hồ sơ, tham gia phòng, nộp kết luận.
- Lớp gọi Airtable phía server.

Cần hoàn thiện trước khi chơi online nhiều người thật:
- Thay lưu trữ phòng trong bộ nhớ bằng database bền vững. Serverless không đảm bảo dữ liệu trong Map còn tồn tại giữa các lần gọi.
- Xác thực danh tính người chơi, giới hạn số ghế 6–8, phân quyền host.
- Ghi nhận chứng cứ đã mở theo từng phòng và đồng bộ thời gian thực.
- Chuyển toàn bộ bảng nội dung sang Airtable và ánh xạ các trường theo Base thực tế.
- Chấm điểm ở server; đáp án không được gửi xuống trình duyệt trước khi host công bố.
- Rà soát logic vụ án và bổ sung chứng cứ đủ sức xác định hung thủ trước phát hành.

## Lưu ý

Đây là starter có thể chạy và triển khai để kiểm tra giao diện. Không phải bản multiplayer production-ready. Airtable chưa được kết nối tự động nếu chưa cấu hình token và Base ID.
