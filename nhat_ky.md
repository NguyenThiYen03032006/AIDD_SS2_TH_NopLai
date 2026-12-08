# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | cb8a252 | Auto | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân hàm filterByStatus trong src/filters.js; 3 test phần A và 4 test cũ qua; node -e kiểm tra ' Done ' -> T3, không tham số/null/số trả mảng mới 6 việc, done:'false' và 1 thuộc active. |
| 2 | B | 1dc1211 | Auto | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa countOverdueByAssignee trong src/report.js; 2 test phần B + các phần trước qua; node -e kiểm tra 00:30 08/12 với TZ=UTC và NY đều đúng, now không hợp lệ ném 'Thời điểm không hợp lệ', dữ liệu bẩn done:'false' và assignee rỗng thành 'Chưa giao'. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

phần việc AI thì sửa luôn đi (Phần A - src/filters.js: thực hiện filterByStatus(tasks, status) theo quy ước done === true là xong; status bỏ khoảng trắng hai đầu, không phân biệt hoa thường; giá trị khác trả mảng mới đủ mọi việc, giữ thứ tự, không đổi dữ liệu gốc).

### Lượt 2

phần việc AI thì sửa luôn đi (Phần B - src/report.js: thực hiện countOverdueByAssignee(tasks, now) đếm việc quá hạn theo người phụ trách tại giờ máy của now; kiểm tra now hợp lệ hoặc ném Error 'Thời điểm không hợp lệ'; bỏ qua due trống/null; assignee trống/null ghi 'Chưa giao'; chỉ giữ người có ít nhất 1 việc quá hạn).
