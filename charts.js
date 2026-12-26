/**
 * BIỂU ĐỒ THỐNG KÊ KẾT QUẢ BẰNG SVG (FONT TIMES NEW ROMAN)
 */

(function (global) {
  "use strict";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Vẽ biểu đồ Donut phân bổ kết quả: Đúng / Sai / Chưa trả lời
   */
  function renderDonutChart(stats) {
    var total = Math.max(1, stats.totalQuestions);
    var segments = [
      { label: "Trả lời đúng", count: stats.correctCount, color: "#15803D", bg: "#DCFCE7" },
      { label: "Trả lời sai", count: stats.wrongCount, color: "#DC2626", bg: "#FEE2E2" },
      { label: "Chưa trả lời", count: stats.unansweredCount, color: "#94A3B8", bg: "#F1F5F9" }
    ];

    var size = 188;
    var cx = size / 2;
    var cy = size / 2;
    var r = 68;
    var circumference = 2 * Math.PI * r;
    var offset = 0;
    var circles = "";

    for (var i = 0; i < segments.length; i++) {
      var seg = segments[i];
      if (seg.count <= 0) continue;
      var fraction = seg.count / total;
      var dash = fraction * circumference;
      circles +=
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" ' +
        'fill="none" stroke="' + seg.color + '" stroke-width="22" ' +
        'stroke-dasharray="' + dash.toFixed(2) + ' ' + (circumference - dash).toFixed(2) + '" ' +
        'stroke-dashoffset="' + (-offset).toFixed(2) + '" ' +
        'transform="rotate(-90 ' + cx + ' ' + cy + ')" />';
      offset += dash;
    }

    if (!circles) {
      circles =
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#E2E8F0" stroke-width="22" />';
    }

    var svg =
      '<svg class="chart-donut-svg" viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '" role="img" aria-label="Biểu đồ tỷ lệ kết quả">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#EEF3FA" stroke-width="22" />' +
        circles +
        '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-family="Times New Roman, Times, serif" font-size="25" font-weight="700" fill="#173B67">' +
          escapeHtml(stats.accuracyPercent) + '%' +
        '</text>' +
        '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-family="Times New Roman, Times, serif" font-size="13" fill="#64748B">' +
          'Độ chính xác' +
        '</text>' +
      '</svg>';

    var legendHtml = '<div class="chart-legend">';
    for (var j = 0; j < segments.length; j++) {
      var s = segments[j];
      var pct = Math.round((s.count / total) * 100);
      legendHtml +=
        '<div class="chart-legend-item">' +
          '<span class="chart-legend-left">' +
            '<span class="chart-dot" style="background:' + s.color + '"></span>' +
            '<span class="chart-legend-label">' + escapeHtml(s.label) + '</span>' +
          '</span>' +
          '<span class="chart-legend-val">' + s.count + ' câu (' + pct + '%)</span>' +
        '</div>';
    }
    legendHtml += "</div>";

    return '<div class="donut-chart-wrap">' + svg + legendHtml + "</div>";
  }

  /**
   * Vẽ biểu đồ cột ngang theo từng bài học trong đề thi
   */
  function renderLessonBarChart(lessonStats) {
    if (!lessonStats || lessonStats.length === 0) {
      return '<p class="muted-text">Chưa có dữ liệu thống kê theo bài học.</p>';
    }

    var html = '<div class="bar-chart-list">';
    for (var i = 0; i < lessonStats.length; i++) {
      var row = lessonStats[i];
      var pct = row.total > 0 ? Math.round((row.earned / row.total) * 100) : 0;
      var barClass = pct >= 80 ? "bar-fill-good" : pct >= 50 ? "bar-fill-mid" : "bar-fill-low";
      html +=
        '<div class="bar-chart-row">' +
          '<div class="bar-chart-head">' +
            '<span class="bar-chart-title">' + escapeHtml(row.code + ": " + row.title) + '</span>' +
            '<span class="bar-chart-score">' + row.correctCount + '/' + row.total + ' câu đúng (' + pct + '%)</span>' +
          '</div>' +
          '<div class="bar-track">' +
            '<div class="bar-fill ' + barClass + '" style="width:' + pct + '%"></div>' +
          '</div>' +
        '</div>';
    }
    html += "</div>";
    return html;
  }

  global.StudyCharts = {
    renderDonutChart: renderDonutChart,
    renderLessonBarChart: renderLessonBarChart
  };
})(window);
