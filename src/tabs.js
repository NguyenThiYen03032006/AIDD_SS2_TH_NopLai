/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */

function renderTabs(tasks, current) {
  // Đếm tổng số công việc
  const total = tasks.length;

  // Chỉ tính là đã xong khi done === true
  const done = tasks.filter(task => task.done === true).length;

  // Số việc đang làm = tổng - số việc đã xong
  const active = total - done;

  // Chuẩn hóa current
  const status = typeof current === 'string'
      ? current.trim().toLowerCase()
      : 'all';

  // Xác định thẻ được chọn
  const selected = ['active', 'done'].includes(status)
      ? status
      : 'all';

  // Tạo nội dung ba thẻ
  const tabs = [
    { key: 'all', text: `Tất cả (${total})` },
    { key: 'active', text: `Đang làm (${active})` },
    { key: 'done', text: `Đã xong (${done})` }
  ];

  // Ghép ba thẻ và đánh dấu thẻ đang chọn
  return tabs
      .map(tab => tab.key === selected
          ? `[${tab.text}]`
          : tab.text
      )
      .join(' · ');
}

module.exports = { renderTabs };
