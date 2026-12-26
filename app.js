/**
 * HỆ THỐNG ÔN TẬP KIẾN THỨC - BỘ ĐIỀU KHIỂN ỨNG DỤNG CHÍNH
 * Gồm 5 trang chức năng:
 * 1. Trang chủ (home)
 * 2. Danh mục ôn tập (catalog)
 * 3. Luyện tập trắc nghiệm (practice) - hỗ trợ cả ABCD và Đúng/Sai, phản hồi âm thanh
 * 4. Kiểm tra kiến thức (exam) - trộn câu hỏi, tùy chọn thời gian, cảnh báo nộp thiếu
 * 5. Kết quả và thống kê (results) - chấm điểm, biểu đồ SVG, bảng xem lại & ôn câu sai
 * (Không tạo phần tự luận theo yêu cầu của người dùng)
 */

(function (global) {
  "use strict";

  var DATA = global.STUDY_DATA;
  var Storage = global.StudyStorage;
  var Audio = global.StudyAudio;
  var Charts = global.StudyCharts;

  var appRoot = document.getElementById("appRoot");
  var modalBackdrop = document.getElementById("modalBackdrop");
  var modalTitle = document.getElementById("modalTitle");
  var modalBody = document.getElementById("modalBody");
  var modalFooter = document.getElementById("modalFooter");

  var headerAudioToggle = document.getElementById("headerAudioToggle");
  var headerAudioIcon = document.getElementById("headerAudioIcon");
  var headerAudioLabel = document.getElementById("headerAudioLabel");
  var headerVolumeSlider = document.getElementById("headerVolumeSlider");
  var headerVolumeText = document.getElementById("headerVolumeText");
  var mobileMenuBtn = document.getElementById("mobileMenuBtn");
  var mobileDrawer = document.getElementById("mobileDrawer");

  var currentView = "home";
  var catalogFilter = {
    chapterId: "all",
    type: "all",
    keyword: ""
  };

  var practiceState = {
    title: "Toàn bộ đề cương (74 câu)",
    filterKey: "all",
    questionIds: [],
    currentIndex: 0,
    pendingCheckIds: {} // dùng khi tắt chế độ hiển thị đáp án ngay
  };

  var examSetup = {
    scopeMode: "all", // all | ch1 | ch2 | custom
    selectedLessons: [],
    questionType: "all", // all | mcq | tf
    countChoice: "20", // 10 | 20 | 30 | 40 | all | custom
    customCount: 25,
    shuffleQuestions: true,
    timePreset: "30", // 0 | 15 | 30 | 45 | custom
    customMinutes: 20
  };

  var examTimerHandle = null;
  var examCurrentIndex = 0;
  var resultReviewFilter = "all"; // all | wrong | correct | unanswered
  var currentResultId = null;

  // ==========================================================================
  // TIỆN ÍCH CHUNG & TRA CỨU DỮ LIỆU
  // ==========================================================================

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getQuestionById(id) {
    for (var i = 0; i < DATA.questions.length; i++) {
      if (DATA.questions[i].id === id) return DATA.questions[i];
    }
    return null;
  }

  function getLessonById(id) {
    for (var i = 0; i < DATA.lessons.length; i++) {
      if (DATA.lessons[i].id === id) return DATA.lessons[i];
    }
    return null;
  }

  function getChapterById(id) {
    for (var i = 0; i < DATA.chapters.length; i++) {
      if (DATA.chapters[i].id === id) return DATA.chapters[i];
    }
    return null;
  }

  function getAllQuestionIds() {
    return DATA.questions.map(function (q) { return q.id; });
  }

  function getQuestionsByFilter(opts) {
    var o = opts || {};
    return DATA.questions.filter(function (q) {
      if (o.chapterId && o.chapterId !== "all" && q.chapterId !== o.chapterId) return false;
      if (o.lessonId && o.lessonId !== "all" && q.lessonId !== o.lessonId) return false;
      if (o.lessonIds && o.lessonIds.length > 0 && o.lessonIds.indexOf(q.lessonId) === -1) return false;
      if (o.type && o.type !== "all" && q.type !== o.type) return false;
      if (o.keyword && o.keyword.trim() !== "") {
        var kw = o.keyword.trim().toLowerCase();
        var lesson = getLessonById(q.lessonId);
        var hay = (q.question + " " + (lesson ? lesson.code + " " + lesson.title : "")).toLowerCase();
        if (hay.indexOf(kw) === -1) return false;
      }
      return true;
    });
  }

  function isPracticeQuestionCompleted(q, record) {
    if (!record) return false;
    if (q.type === "mcq") return Boolean(record.selected);
    if (q.type === "tf") return Boolean(record.isComplete);
    return false;
  }

  function isPracticeQuestionCorrect(q, record) {
    if (!record) return false;
    if (q.type === "mcq") return Boolean(record.isCorrect);
    if (q.type === "tf") return Boolean(record.isComplete && record.isAllCorrect);
    return false;
  }

  function computeOverallStats() {
    var progress = Storage.getState().practiceProgress;
    var total = DATA.questions.length;
    var completed = 0;
    var correct = 0;
    var wrong = 0;

    for (var i = 0; i < total; i++) {
      var q = DATA.questions[i];
      var rec = progress[q.id];
      if (isPracticeQuestionCompleted(q, rec)) {
        completed++;
        if (isPracticeQuestionCorrect(q, rec)) {
          correct++;
        } else {
          wrong++;
        }
      }
    }

    var wrongBankCount = Storage.getWrongQuestionIds().filter(function (id) {
      return Boolean(getQuestionById(id));
    }).length;

    return {
      totalChapters: DATA.chapters.length,
      totalLessons: DATA.lessons.length,
      totalQuestions: total,
      completedQuestions: completed,
      correctQuestions: correct,
      wrongQuestions: wrong,
      wrongBankCount: wrongBankCount,
      progressPercent: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }

  function computeSubsetStats(questionList) {
    var progress = Storage.getState().practiceProgress;
    var total = questionList.length;
    var completed = 0;
    var correct = 0;
    for (var i = 0; i < total; i++) {
      var q = questionList[i];
      var rec = progress[q.id];
      if (isPracticeQuestionCompleted(q, rec)) {
        completed++;
        if (isPracticeQuestionCorrect(q, rec)) correct++;
      }
    }
    return {
      total: total,
      completed: completed,
      correct: correct,
      percent: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }

  function formatDuration(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var mins = Math.floor(s / 60);
    var rem = s % 60;
    return (mins < 10 ? "0" : "") + mins + ":" + (rem < 10 ? "0" : "") + rem;
  }

  function formatDateTime(ts) {
    try {
      var d = new Date(ts);
      var dd = ("0" + d.getDate()).slice(-2);
      var mm = ("0" + (d.getMonth() + 1)).slice(-2);
      var yyyy = d.getFullYear();
      var hh = ("0" + d.getHours()).slice(-2);
      var min = ("0" + d.getMinutes()).slice(-2);
      return dd + "/" + mm + "/" + yyyy + " " + hh + ":" + min;
    } catch (e) {
      return "";
    }
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // ==========================================================================
  // ÂM THANH & HỘP THOẠI MODAL
  // ==========================================================================

  function renderSpeakerIcon(isOn) {
    if (isOn) {
      return (
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
          '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>' +
          '<path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>' +
        '</svg>'
      );
    }
    return (
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
        '<line x1="23" y1="9" x2="17" y2="15"></line>' +
        '<line x1="17" y1="9" x2="23" y2="15"></line>' +
      '</svg>'
    );
  }

  function syncAudioUI(audioState) {
    var on = audioState.enabled;
    var vol = audioState.volume;

    headerAudioIcon.innerHTML = renderSpeakerIcon(on);
    headerAudioLabel.textContent = on ? "Âm thanh: Bật" : "Âm thanh: Tắt";
    headerAudioToggle.classList.toggle("muted", !on);
    headerVolumeSlider.value = String(vol);
    headerVolumeText.textContent = vol + "%";

    var pToggle = document.getElementById("practiceAudioToggle");
    var pSlider = document.getElementById("practiceVolumeSlider");
    var pText = document.getElementById("practiceVolumeText");
    if (pToggle) {
      pToggle.innerHTML = renderSpeakerIcon(on) + "<span>" + (on ? "Âm thanh: Bật" : "Âm thanh: Tắt") + "</span>";
      pToggle.classList.toggle("muted", !on);
    }
    if (pSlider) pSlider.value = String(vol);
    if (pText) pText.textContent = vol + "%";
  }

  function openModal(opts) {
    modalTitle.textContent = opts.title || "Xác nhận";
    modalBody.innerHTML = opts.bodyHtml || "";
    modalFooter.innerHTML = "";

    var buttons = opts.buttons || [];
    for (var i = 0; i < buttons.length; i++) {
      (function (btnCfg) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "btn " + (btnCfg.className || "btn-outline");
        b.textContent = btnCfg.label;
        b.addEventListener("click", function () {
          closeModal();
          if (typeof btnCfg.onClick === "function") btnCfg.onClick();
        });
        modalFooter.appendChild(b);
      })(buttons[i]);
    }

    modalBackdrop.hidden = false;
  }

  function closeModal() {
    modalBackdrop.hidden = true;
  }

  modalBackdrop.addEventListener("click", function (e) {
    if (e.target === modalBackdrop) closeModal();
  });

  // ==========================================================================
  // ĐIỀU HƯỚNG GIỮA CÁC TRANG
  // ==========================================================================

  function updateNavHighlight(view) {
    var links = document.querySelectorAll("[data-nav]");
    for (var i = 0; i < links.length; i++) {
      var el = links[i];
      if (el.classList.contains("nav-link") || el.classList.contains("mobile-nav-link")) {
        el.classList.toggle("active", el.getAttribute("data-nav") === view);
      }
    }
  }

  function navigateTo(view, opts) {
    currentView = view;
    updateNavHighlight(view);
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");

    if (view !== "results") {
      Storage.setNavigationState(view);
    } else {
      Storage.setNavigationState(view, currentResultId);
    }

    if (view === "home") renderHome();
    else if (view === "catalog") renderCatalog();
    else if (view === "practice") {
      if (practiceState.questionIds.length === 0) {
        initDefaultPracticeSession();
      }
      renderPractice();
    } else if (view === "exam") renderExamView();
    else if (view === "results") renderResultsView(opts && opts.resultId ? opts.resultId : currentResultId);

    global.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initDefaultPracticeSession() {
    var saved = Storage.getState().activePractice;
    if (saved && Array.isArray(saved.questionIds) && saved.questionIds.length > 0) {
      var validIds = saved.questionIds.filter(function (id) { return Boolean(getQuestionById(id)); });
      if (validIds.length > 0) {
        practiceState.title = saved.title || "Phiên ôn tập đã lưu";
        practiceState.filterKey = saved.filterKey || "saved";
        practiceState.questionIds = validIds;
        practiceState.currentIndex = Math.min(saved.currentIndex || 0, validIds.length - 1);
        return;
      }
    }
    startPracticeSession({
      title: "Toàn bộ đề cương (74 câu)",
      filterKey: "all",
      questionIds: getAllQuestionIds(),
      startIndex: 0
    });
  }

  function startPracticeSession(cfg) {
    var ids = (cfg.questionIds || []).filter(function (id) { return Boolean(getQuestionById(id)); });
    if (ids.length === 0) return;
    practiceState.title = cfg.title || "Luyện tập trắc nghiệm";
    practiceState.filterKey = cfg.filterKey || "custom";
    practiceState.questionIds = ids;
    practiceState.currentIndex = Math.max(0, Math.min(cfg.startIndex || 0, ids.length - 1));
    practiceState.pendingCheckIds = {};

    Storage.setActivePractice({
      title: practiceState.title,
      filterKey: practiceState.filterKey,
      questionIds: practiceState.questionIds,
      currentIndex: practiceState.currentIndex
    });
    navigateTo("practice");
  }

  // ==========================================================================
  // TRANG 1 – TRANG CHỦ
  // ==========================================================================

  function renderHome() {
    var stats = computeOverallStats();
    var activePractice = Storage.getState().activePractice;
    var activeExam = Storage.getState().activeExam;
    var history = Storage.getExamHistory();

    var chapterCardsHtml = DATA.chapters.map(function (ch) {
      var chQuestions = getQuestionsByFilter({ chapterId: ch.id });
      var chStats = computeSubsetStats(chQuestions);
      var chLessons = DATA.lessons.filter(function (l) { return l.chapterId === ch.id; });
      return (
        '<div class="chapter-summary-item">' +
          '<div class="chapter-summary-head">' +
            '<span class="chapter-summary-name">' + esc(ch.code + ": " + ch.title) + '</span>' +
            '<span class="chapter-summary-stat">' + chStats.completed + '/' + chStats.total + ' câu (' + chStats.percent + '%)</span>' +
          '</div>' +
          '<p class="muted-text" style="margin:0 0 10px; font-size:0.93rem;">Gồm ' + chLessons.length + ' bài học (' + chLessons[0].code + ' – ' + chLessons[chLessons.length - 1].code + '): ' + esc(ch.description) + '</p>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + chStats.percent + '%"></div></div>' +
          '<div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="practice-chapter" data-chapter="' + esc(ch.id) + '">Luyện tập ' + esc(ch.code) + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="catalog-chapter" data-chapter="' + esc(ch.id) + '">Xem bài học</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var historyRowsHtml = "";
    if (history.length === 0) {
      historyRowsHtml = '<p class="muted-text" style="margin:8px 0 0; font-size:0.95rem;">Chưa có bài kiểm tra nào được lưu. Hãy thử chế độ Kiểm tra kiến thức để đánh giá năng lực.</p>';
    } else {
      historyRowsHtml = '<div class="history-mini-list">' +
        history.slice(0, 3).map(function (h) {
          return (
            '<div class="history-mini-row">' +
              '<div>' +
                '<div style="font-weight:700; color:var(--navy);">' + esc(h.title) + '</div>' +
                '<div class="muted-text" style="font-size:0.86rem;">' + esc(formatDateTime(h.createdAt)) + ' • ' + h.correctCount + '/' + h.totalQuestions + ' câu đúng</div>' +
              '</div>' +
              '<div style="display:flex; align-items:center; gap:8px;">' +
                '<span class="badge ' + (h.score10 >= 8 ? "badge-green" : h.score10 >= 5 ? "" : "badge-red") + '">' + h.score10.toFixed(2) + ' đ</span>' +
                '<button type="button" class="btn btn-outline btn-sm" data-action="view-result" data-id="' + esc(h.id) + '">Xem</button>' +
              '</div>' +
            '</div>'
          );
        }).join("") +
      '</div>';
    }

    var resumeBanner = "";
    if (activeExam && Array.isArray(activeExam.questionIds) && activeExam.questionIds.length > 0) {
      resumeBanner =
        '<div class="wrong-callout" style="border-left-color: var(--amber); background: var(--amber-bg); margin-bottom:20px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">' +
          '<div>' +
            '<strong style="color:var(--navy);">Bạn đang có bài kiểm tra chưa nộp (' + activeExam.questionIds.length + ' câu)</strong>' +
            '<div class="muted-text" style="font-size:0.93rem;">Tiến độ làm bài đã được tự động lưu lại. Bạn có thể quay lại làm tiếp ngay.</div>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm" data-nav="exam">Tiếp tục bài kiểm tra</button>' +
        '</div>';
    }

    appRoot.innerHTML =
      '<div class="view-fade">' +
        resumeBanner +
        '<section class="hero-card">' +
          '<div class="hero-grid">' +
            '<div>' +
              '<span class="hero-kicker">' + esc(DATA.meta.examPeriod) + ' • ' + esc(DATA.meta.textbook) + '</span>' +
              '<h1 class="hero-title">' + esc(DATA.meta.systemTitle) + '</h1>' +
              '<div class="hero-subject">Môn học: ' + esc(DATA.meta.subjectName) + '</div>' +
              '<div class="hero-source">Nguồn tài liệu: ' + esc(DATA.meta.schoolSource) + '</div>' +
              '<p class="hero-greeting">' +
                'Chào mừng bạn đến với nền tảng ôn tập trực tuyến. Toàn bộ câu hỏi và đáp án được biên soạn chính xác từ đề cương chính thức, gồm <strong>60 câu trắc nghiệm nhiều lựa chọn</strong> (Bài 1–10) và <strong>14 câu trắc nghiệm Đúng / Sai</strong> (56 ý nhận định), giúp bạn củng cố kiến thức vững chắc trước kì kiểm tra cuối kì I.' +
              '</p>' +
              '<div class="hero-cta-row">' +
                '<button type="button" class="btn btn-primary btn-lg" id="homeStartPracticeBtn">BẮT ĐẦU ÔN TẬP</button>' +
                '<button type="button" class="btn btn-navy btn-lg" id="homeStartExamBtn">KIỂM TRA KIẾN THỨC</button>' +
                (activePractice && activePractice.questionIds && activePractice.questionIds.length > 0
                  ? '<button type="button" class="btn btn-secondary btn-lg" id="homeResumePracticeBtn">Tiếp tục phiên đang học</button>'
                  : '') +
              '</div>' +
            '</div>' +

            '<div class="guide-panel">' +
              '<h2 class="guide-panel-title">Hướng dẫn sử dụng nhanh</h2>' +
              '<ol class="guide-steps">' +
                '<li class="guide-step-item"><span class="guide-step-num">1</span><span>Chọn <strong>Danh mục ôn tập</strong> để luyện theo từng chương, từng bài học hoặc lọc riêng dạng câu hỏi ABCD / Đúng – Sai.</span></li>' +
                '<li class="guide-step-item"><span class="guide-step-num">2</span><span>Khi <strong>Luyện tập trắc nghiệm</strong>, hệ thống phát âm thanh phản hồi Đúng/Sai ngay sau khi chọn và lưu tiến độ tự động.</span></li>' +
                '<li class="guide-step-item"><span class="guide-step-num">3</span><span>Vào <strong>Kiểm tra kiến thức</strong> để làm bài thi trộn câu hỏi, bấm giờ, tự động chấm điểm và ôn lại các câu làm sai.</span></li>' +
              '</ol>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="kpi-grid">' +
          '<div class="kpi-card">' +
            '<div class="kpi-label">Tổng số chương / bài học</div>' +
            '<div class="kpi-value">' + stats.totalChapters + ' Chương / ' + stats.totalLessons + ' Bài</div>' +
            '<div class="kpi-note">Bài 1 đến Bài 10 theo chương trình HK I</div>' +
          '</div>' +
          '<div class="kpi-card">' +
            '<div class="kpi-label">Tổng số câu hỏi</div>' +
            '<div class="kpi-value">' + stats.totalQuestions + ' câu hỏi</div>' +
            '<div class="kpi-note">60 câu 4 lựa chọn &amp; 14 câu Đúng / Sai (56 ý)</div>' +
          '</div>' +
          '<div class="kpi-card">' +
            '<div class="kpi-label">Tiến độ ôn tập</div>' +
            '<div class="kpi-value">' + stats.progressPercent + '%</div>' +
            '<div class="progress-track"><div class="progress-fill green" style="width:' + stats.progressPercent + '%"></div></div>' +
          '</div>' +
          '<div class="kpi-card">' +
            '<div class="kpi-label">Số câu đã hoàn thành</div>' +
            '<div class="kpi-value">' + stats.completedQuestions + ' / ' + stats.totalQuestions + '</div>' +
            '<div class="kpi-note">Đúng: ' + stats.correctQuestions + ' câu • Cần ôn: ' + stats.wrongBankCount + ' câu</div>' +
          '</div>' +
        '</section>' +

        '<section class="home-lower-grid">' +
          '<div class="card">' +
            '<h2 class="card-title">Tổng quan nội dung theo Chương</h2>' +
            '<p class="muted-text" style="margin:0; font-size:0.95rem;">Theo dõi mức độ hoàn thành của từng chương học và bắt đầu ôn tập nhanh.</p>' +
            '<div class="chapter-summary-list">' + chapterCardsHtml + '</div>' +
          '</div>' +

          '<div class="quick-box-stack">' +
            '<div class="wrong-callout">' +
              '<h3 class="card-title" style="font-size:1.15rem;">Ôn tập các câu trả lời sai</h3>' +
              '<p class="muted-text" style="margin:0 0 12px; font-size:0.95rem;">' +
                (stats.wrongBankCount > 0
                  ? 'Hiện có <strong>' + stats.wrongBankCount + ' câu hỏi</strong> bạn đã trả lời chưa chính xác hoặc cần củng cố lại.'
                  : 'Hiện bạn chưa có câu sai nào cần ôn lại. Hãy tiếp tục luyện tập hoặc làm bài kiểm tra!') +
              '</p>' +
              '<button type="button" class="btn btn-secondary" id="homeWrongReviewBtn"' + (stats.wrongBankCount === 0 ? ' disabled' : '') + '>' +
                'Ôn tập câu sai (' + stats.wrongBankCount + ')' +
              '</button>' +
            '</div>' +

            '<div class="card">' +
              '<div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">' +
                '<h3 class="card-title" style="margin:0; font-size:1.15rem;">Lịch sử kiểm tra gần đây</h3>' +
                (history.length > 0 ? '<button type="button" class="btn btn-outline btn-sm" data-nav="exam">Tất cả</button>' : '') +
              '</div>' +
              historyRowsHtml +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';

    document.getElementById("homeStartPracticeBtn").addEventListener("click", function () {
      navigateTo("catalog");
    });
    document.getElementById("homeStartExamBtn").addEventListener("click", function () {
      navigateTo("exam");
    });
    var resumeBtn = document.getElementById("homeResumePracticeBtn");
    if (resumeBtn) {
      resumeBtn.addEventListener("click", function () {
        initDefaultPracticeSession();
        navigateTo("practice");
      });
    }
    var wrongBtn = document.getElementById("homeWrongReviewBtn");
    if (wrongBtn) {
      wrongBtn.addEventListener("click", function () {
        launchWrongQuestionsPractice();
      });
    }
  }

  function launchWrongQuestionsPractice() {
    var ids = Storage.getWrongQuestionIds().filter(function (id) { return Boolean(getQuestionById(id)); });
    if (ids.length === 0) return;
    startPracticeSession({
      title: "Ôn tập các câu trả lời sai (" + ids.length + " câu)",
      filterKey: "wrong-bank",
      questionIds: ids,
      startIndex: 0
    });
  }

  // ==========================================================================
  // TRANG 2 – DANH MỤC ÔN TẬP
  // ==========================================================================

  function renderCatalog() {
    var stats = computeOverallStats();
    var filteredAll = getQuestionsByFilter({
      chapterId: catalogFilter.chapterId,
      type: catalogFilter.type,
      keyword: catalogFilter.keyword
    });

    var chaptersToRender = DATA.chapters.filter(function (ch) {
      return catalogFilter.chapterId === "all" || ch.id === catalogFilter.chapterId;
    });

    var groupsHtml = "";
    for (var c = 0; c < chaptersToRender.length; c++) {
      var ch = chaptersToRender[c];
      var chLessons = DATA.lessons.filter(function (l) { return l.chapterId === ch.id; });
      var lessonCardsHtml = "";

      for (var i = 0; i < chLessons.length; i++) {
        var lesson = chLessons[i];
        var lessonQs = getQuestionsByFilter({
          lessonId: lesson.id,
          type: catalogFilter.type,
          keyword: catalogFilter.keyword
        });

        if (lessonQs.length === 0) continue;

        var mcqCount = lessonQs.filter(function (q) { return q.type === "mcq"; }).length;
        var tfCount = lessonQs.filter(function (q) { return q.type === "tf"; }).length;
        var lStats = computeSubsetStats(lessonQs);

        lessonCardsHtml +=
          '<article class="lesson-card">' +
            '<div>' +
              '<div class="lesson-top">' +
                '<div>' +
                  '<span class="lesson-code">' + esc(lesson.code) + '</span>' +
                  '<h3 class="lesson-title">' + esc(lesson.title) + '</h3>' +
                '</div>' +
                '<span class="badge">' + lessonQs.length + ' câu</span>' +
              '</div>' +
              '<p class="lesson-summary">' + esc(lesson.summary) + '</p>' +
            '</div>' +

            '<div>' +
              '<div class="lesson-badges" style="margin-bottom:12px;">' +
                (mcqCount > 0 ? '<span class="badge badge-neutral">' + mcqCount + ' câu 4 lựa chọn</span>' : '') +
                (tfCount > 0 ? '<span class="badge badge-neutral">' + tfCount + ' câu Đúng / Sai</span>' : '') +
              '</div>' +
              '<div class="lesson-progress-row">' +
                '<span>Mức độ hoàn thành: <strong>' + lStats.completed + '/' + lStats.total + '</strong> (' + lStats.percent + '%)</span>' +
                '<span>Đúng: <strong style="color:var(--green);">' + lStats.correct + '</strong></span>' +
              '</div>' +
              '<div class="progress-track"><div class="progress-fill ' + (lStats.percent === 100 ? "green" : "") + '" style="width:' + lStats.percent + '%"></div></div>' +
            '</div>' +

            '<div class="lesson-footer">' +
              '<span class="muted-text" style="font-size:0.88rem;">' +
                (lStats.completed === lStats.total && lStats.total > 0 ? "Đã hoàn thành lượt ôn" : lStats.completed > 0 ? "Đang ôn tập dở" : "Chưa bắt đầu") +
              '</span>' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="start-lesson" data-lesson="' + esc(lesson.id) + '">BẮT ĐẦU</button>' +
            '</div>' +
          '</article>';
      }

      if (lessonCardsHtml !== "") {
        groupsHtml +=
          '<section class="chapter-group">' +
            '<div class="chapter-group-header">' +
              '<h2 class="chapter-group-title">' + esc(ch.code + ": " + ch.title) + '</h2>' +
              '<span class="chapter-group-desc">' + esc(ch.description) + '</span>' +
            '</div>' +
            '<div class="lessons-grid">' + lessonCardsHtml + '</div>' +
          '</section>';
      }
    }

    if (groupsHtml === "") {
      groupsHtml =
        '<div class="empty-state" style="margin-top:20px;">' +
          '<h3 style="margin:0 0 8px; color:var(--navy);">Không tìm thấy bài học hoặc câu hỏi phù hợp</h3>' +
          '<p class="muted-text" style="margin:0 0 14px;">Vui lòng thử đổi bộ lọc Chương, Dạng câu hỏi hoặc xóa từ khóa tìm kiếm.</p>' +
          '<button type="button" class="btn btn-secondary" id="resetCatalogFilterBtn">Hiển thị tất cả bài học</button>' +
        '</div>';
    }

    appRoot.innerHTML =
      '<div class="view-fade">' +
        '<div class="section-header-bar">' +
          '<div class="page-title-wrap">' +
            '<h1>DANH MỤC ÔN TẬP</h1>' +
            '<p class="page-subtitle">Phân chia theo Chương, Bài học (Bài 1–10) và Dạng câu hỏi trong Đề cương Công nghệ 10.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-outline" data-nav="home">Quay về trang chủ</button>' +
        '</div>' +

        '<section class="card">' +
          '<div class="filter-toolbar">' +
            '<div class="form-field">' +
              '<label class="form-label" for="catalogChapterSelect">Lọc theo Chương</label>' +
              '<select class="form-control" id="catalogChapterSelect">' +
                '<option value="all"' + (catalogFilter.chapterId === "all" ? " selected" : "") + '>Tất cả chương (Chương I &amp; II)</option>' +
                DATA.chapters.map(function (c) {
                  return '<option value="' + esc(c.id) + '"' + (catalogFilter.chapterId === c.id ? " selected" : "") + '>' + esc(c.code + ": " + c.title) + '</option>';
                }).join("") +
              '</select>' +
            '</div>' +

            '<div class="form-field">' +
              '<label class="form-label" for="catalogTypeSelect">Lọc theo Dạng câu hỏi</label>' +
              '<select class="form-control" id="catalogTypeSelect">' +
                '<option value="all"' + (catalogFilter.type === "all" ? " selected" : "") + '>Tất cả dạng (74 câu)</option>' +
                '<option value="mcq"' + (catalogFilter.type === "mcq" ? " selected" : "") + '>Phần I: Trắc nghiệm nhiều lựa chọn (60 câu)</option>' +
                '<option value="tf"' + (catalogFilter.type === "tf" ? " selected" : "") + '>Phần II: Trắc nghiệm Đúng / Sai (14 câu)</option>' +
              '</select>' +
            '</div>' +

            '<div class="form-field">' +
              '<label class="form-label" for="catalogKeywordInput">Tìm kiếm bài học hoặc nội dung</label>' +
              '<input type="search" class="form-control" id="catalogKeywordInput" placeholder="Nhập tên bài học hoặc từ khóa..." value="' + esc(catalogFilter.keyword) + '" />' +
            '</div>' +
          '</div>' +

          '<div class="catalog-toolbar-actions">' +
            '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
              '<button type="button" class="btn btn-primary btn-sm" id="practiceFilteredBtn"' + (filteredAll.length === 0 ? " disabled" : "") + '>' +
                'Luyện tập tất cả theo bộ lọc (' + filteredAll.length + ' câu)' +
              '</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="catalogWrongBtn"' + (stats.wrongBankCount === 0 ? " disabled" : "") + '>' +
                'Ôn riêng câu trả lời sai (' + stats.wrongBankCount + ')' +
              '</button>' +
            '</div>' +
            '<button type="button" class="btn btn-danger-outline btn-sm" id="resetProgressBtn">Đặt lại tiến độ ôn tập</button>' +
          '</div>' +
        '</section>' +

        groupsHtml +
      '</div>';

    document.getElementById("catalogChapterSelect").addEventListener("change", function (e) {
      catalogFilter.chapterId = e.target.value;
      renderCatalog();
    });
    document.getElementById("catalogTypeSelect").addEventListener("change", function (e) {
      catalogFilter.type = e.target.value;
      renderCatalog();
    });
    var kwInput = document.getElementById("catalogKeywordInput");
    kwInput.addEventListener("input", function (e) {
      catalogFilter.keyword = e.target.value;
      var cursorPos = e.target.selectionStart;
      renderCatalog();
      var nextInput = document.getElementById("catalogKeywordInput");
      if (nextInput) {
        nextInput.focus();
        try { nextInput.setSelectionRange(cursorPos, cursorPos); } catch (err) {}
      }
    });

    var pFilteredBtn = document.getElementById("practiceFilteredBtn");
    if (pFilteredBtn) {
      pFilteredBtn.addEventListener("click", function () {
        if (filteredAll.length === 0) return;
        startPracticeSession({
          title: buildCatalogSessionTitle(),
          filterKey: "catalog-" + catalogFilter.chapterId + "-" + catalogFilter.type,
          questionIds: filteredAll.map(function (q) { return q.id; }),
          startIndex: 0
        });
      });
    }

    var wrongBtn = document.getElementById("catalogWrongBtn");
    if (wrongBtn) {
      wrongBtn.addEventListener("click", launchWrongQuestionsPractice);
    }

    var resetFilterBtn = document.getElementById("resetCatalogFilterBtn");
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener("click", function () {
        catalogFilter = { chapterId: "all", type: "all", keyword: "" };
        renderCatalog();
      });
    }

    document.getElementById("resetProgressBtn").addEventListener("click", function () {
      openModal({
        title: "Xác nhận đặt lại tiến độ",
        bodyHtml: "<p style='margin:0;'>Bạn có chắc chắn muốn xóa toàn bộ tiến độ luyện tập đã lưu? (Lịch sử các bài kiểm tra vẫn được giữ nguyên.)</p>",
        buttons: [
          { label: "Hủy", className: "btn-outline" },
          {
            label: "Đặt lại tiến độ",
            className: "btn-danger-outline",
            onClick: function () {
              Storage.clearAllPractice();
              Storage.clearWrongBank();
              renderCatalog();
            }
          }
        ]
      });
    });
  }

  function buildCatalogSessionTitle() {
    var parts = [];
    if (catalogFilter.chapterId === "all") parts.push("Toàn bộ đề cương");
    else {
      var ch = getChapterById(catalogFilter.chapterId);
      parts.push(ch ? ch.code + ": " + ch.title : "Theo chương");
    }
    if (catalogFilter.type === "mcq") parts.push("Nhiều lựa chọn");
    else if (catalogFilter.type === "tf") parts.push("Đúng / Sai");
    return parts.join(" — ");
  }

  // ==========================================================================
  // TRANG 3 – LUYỆN TẬP TRẮC NGHIỆM (PHẢN HỒI ĐÚNG/SAI BẰNG ÂM THANH)
  // ==========================================================================

  function renderPractice() {
    var ids = practiceState.questionIds;
    if (!ids || ids.length === 0) {
      initDefaultPracticeSession();
      ids = practiceState.questionIds;
    }

    var idx = Math.max(0, Math.min(practiceState.currentIndex, ids.length - 1));
    practiceState.currentIndex = idx;
    var q = getQuestionById(ids[idx]);
    var lesson = getLessonById(q.lessonId);
    var settings = Storage.getSettings();
    var progress = Storage.getState().practiceProgress;
    var rec = progress[q.id] || null;
    var immediateMode = settings.showAnswerImmediately;

    // Tính tiến độ phiên hiện tại
    var answeredCount = 0;
    var correctCount = 0;
    var wrongCount = 0;
    var wrongIdsInSession = [];

    for (var i = 0; i < ids.length; i++) {
      var itemQ = getQuestionById(ids[i]);
      var itemRec = progress[ids[i]];
      if (isPracticeQuestionCompleted(itemQ, itemRec)) {
        answeredCount++;
        if (isPracticeQuestionCorrect(itemQ, itemRec)) {
          correctCount++;
        } else {
          wrongCount++;
          wrongIdsInSession.push(ids[i]);
        }
      }
    }

    var pct = Math.round((answeredCount / ids.length) * 100);
    var isEvaluated = isQuestionEvaluatedInPractice(q, rec, immediateMode);

    // Render nội dung câu hỏi
    var bodyHtml = "";
    if (q.type === "mcq") {
      bodyHtml = renderPracticeMcqBody(q, rec, isEvaluated);
    } else {
      bodyHtml = renderPracticeTfBody(q, rec, immediateMode, isEvaluated);
    }

    // Navigator Grid
    var navButtonsHtml = ids.map(function (qId, nIdx) {
      var nq = getQuestionById(qId);
      var nrec = progress[qId];
      var cls = "nav-num-btn";
      if (nIdx === idx) cls += " current";
      if (nq.type === "mcq") {
        if (nrec && nrec.selected) {
          if (immediateMode || practiceState.pendingCheckIds[qId]) {
            cls += nrec.isCorrect ? " state-correct" : " state-wrong";
          } else {
            cls += " state-answered";
          }
        }
      } else {
        if (nrec && nrec.statements) {
          var countSel = Object.keys(nrec.statements).filter(function (k) {
            return nrec.statements[k] === true || nrec.statements[k] === false;
          }).length;
          if (countSel === 4) {
            if (immediateMode || practiceState.pendingCheckIds[qId]) {
              cls += nrec.isAllCorrect ? " state-correct" : " state-wrong";
            } else {
              cls += " state-answered";
            }
          } else if (countSel > 0) {
            cls += " state-partial";
          }
        }
      }
      return '<button type="button" class="' + cls + '" data-action="jump-practice" data-index="' + nIdx + '">' + (nIdx + 1) + '</button>';
    }).join("");

    var audioOn = Audio.isEnabled();
    var vol = Audio.getVolume();

    appRoot.innerHTML =
      '<div class="view-fade">' +
        '<div class="section-header-bar">' +
          '<div class="page-title-wrap">' +
            '<h1>LUYỆN TẬP TRẮC NGHIỆM</h1>' +
            '<p class="page-subtitle">' + esc(practiceState.title) + '</p>' +
          '</div>' +
          '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-outline" data-nav="catalog">Danh mục ôn tập</button>' +
            '<button type="button" class="btn btn-outline" data-nav="home">Quay về trang chủ</button>' +
          '</div>' +
        '</div>' +

        '<section class="practice-controls-bar">' +
          '<div class="inline-audio-controls">' +
            '<button type="button" class="audio-toggle-btn ' + (audioOn ? "" : "muted") + '" id="practiceAudioToggle">' +
              renderSpeakerIcon(audioOn) +
              '<span>' + (audioOn ? "Âm thanh: Bật" : "Âm thanh: Tắt") + '</span>' +
            '</button>' +
            '<div style="display:flex; align-items:center; gap:8px;">' +
              '<label for="practiceVolumeSlider" style="font-size:0.9rem; font-weight:700; color:var(--navy);">Âm lượng:</label>' +
              '<input type="range" id="practiceVolumeSlider" min="0" max="100" value="' + vol + '" style="width:90px; accent-color:var(--blue); cursor:pointer;" />' +
              '<span id="practiceVolumeText" style="font-size:0.88rem; font-weight:700; color:var(--gray); min-width:36px;">' + vol + '%</span>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex; align-items:center; flex-wrap:wrap; gap:12px;">' +
            '<label class="checkbox-pill">' +
              '<input type="checkbox" id="practiceImmediateToggle"' + (immediateMode ? " checked" : "") + ' />' +
              '<span>Hiện đáp án ngay sau khi chọn</span>' +
            '</label>' +
            '<button type="button" class="btn btn-outline btn-sm" id="resetSessionBtn">Làm lại toàn bộ phiên</button>' +
          '</div>' +
        '</section>' +

        '<section class="card" style="padding:16px 20px; margin-bottom:18px;">' +
          '<div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:8px;">' +
            '<span style="font-weight:700; color:var(--navy);">Tiến độ phiên ôn tập: ' + answeredCount + ' / ' + ids.length + ' câu (' + pct + '%)</span>' +
            '<div style="display:flex; gap:14px; font-size:0.94rem;">' +
              '<span style="color:var(--green); font-weight:700;">Đúng: ' + correctCount + '</span>' +
              '<span style="color:var(--red); font-weight:700;">Chưa chính xác: ' + wrongCount + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '</section>' +

        '<div class="workspace-grid">' +
          '<article class="question-card">' +
            '<div class="question-meta-row">' +
              '<span class="question-number-heading">Câu ' + (idx + 1) + ' / ' + ids.length + '</span>' +
              '<div class="question-meta-tags">' +
                '<span class="badge">' + esc(lesson ? lesson.code + ": " + lesson.title : "") + '</span>' +
                '<span class="badge badge-neutral">' + (q.type === "mcq" ? "Nhiều lựa chọn (A, B, C, D)" : "Trắc nghiệm Đúng / Sai") + '</span>' +
                '<span class="badge badge-neutral">' + esc(q.sourceLabel) + '</span>' +
              '</div>' +
            '</div>' +

            '<h2 class="question-stem">' + esc(q.question) + '</h2>' +

            bodyHtml +

            '<div class="question-nav-actions">' +
              '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                '<button type="button" class="btn btn-outline" id="prevPracticeBtn"' + (idx === 0 ? " disabled" : "") + '>CÂU TRƯỚC</button>' +
                '<button type="button" class="btn btn-secondary" id="retrySingleBtn">Làm lại câu này</button>' +
              '</div>' +
              '<button type="button" class="btn btn-primary" id="nextPracticeBtn"' + (idx >= ids.length - 1 ? " disabled" : "") + '>CÂU TIẾP THEO</button>' +
            '</div>' +
          '</article>' +

          '<aside class="navigator-card">' +
            '<h3 class="navigator-title">Danh sách câu hỏi (' + ids.length + ')</h3>' +
            '<div class="navigator-grid">' + navButtonsHtml + '</div>' +
            '<div class="navigator-legend">' +
              '<div class="legend-item"><span class="legend-swatch" style="background:var(--white); border-color:var(--navy);"></span><span>Đang xem</span></div>' +
              '<div class="legend-item"><span class="legend-swatch" style="background:var(--green-bg); border-color:var(--green-border);"></span><span>Đúng</span></div>' +
              '<div class="legend-item"><span class="legend-swatch" style="background:var(--red-bg); border-color:var(--red-border);"></span><span>Sai</span></div>' +
              '<div class="legend-item"><span class="legend-swatch" style="background:var(--amber-bg); border-color:var(--amber-border);"></span><span>Làm dở</span></div>' +
            '</div>' +
            (wrongIdsInSession.length > 0
              ? '<div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border);">' +
                  '<button type="button" class="btn btn-secondary btn-sm" id="practiceSessionWrongBtn" style="width:100%;">Ôn riêng câu sai (' + wrongIdsInSession.length + ' câu)</button>' +
                '</div>'
              : '') +
          '</aside>' +
        '</div>' +
      '</div>';

    // Bind Practice Controls
    document.getElementById("practiceAudioToggle").addEventListener("click", function () {
      var next = Audio.toggleEnabled();
      Storage.updateSettings({ soundEnabled: next });
    });
    document.getElementById("practiceVolumeSlider").addEventListener("input", function (e) {
      var val = Audio.setVolume(e.target.value);
      Storage.updateSettings({ soundVolume: val });
    });
    document.getElementById("practiceImmediateToggle").addEventListener("change", function (e) {
      Storage.updateSettings({ showAnswerImmediately: e.target.checked });
      renderPractice();
    });

    document.getElementById("prevPracticeBtn").addEventListener("click", function () {
      if (practiceState.currentIndex > 0) {
        practiceState.currentIndex--;
        savePracticeCursor();
        renderPractice();
      }
    });
    document.getElementById("nextPracticeBtn").addEventListener("click", function () {
      if (practiceState.currentIndex < practiceState.questionIds.length - 1) {
        practiceState.currentIndex++;
        savePracticeCursor();
        renderPractice();
      }
    });
    document.getElementById("retrySingleBtn").addEventListener("click", function () {
      delete practiceState.pendingCheckIds[q.id];
      Storage.clearPracticeQuestion(q.id);
      renderPractice();
    });
    document.getElementById("resetSessionBtn").addEventListener("click", function () {
      openModal({
        title: "Làm lại phiên luyện tập này",
        bodyHtml: "<p style='margin:0;'>Bạn muốn xóa kết quả đã chọn của " + ids.length + " câu hỏi trong phiên này để làm lại từ đầu?</p>",
        buttons: [
          { label: "Hủy", className: "btn-outline" },
          {
            label: "Làm lại",
            className: "btn-primary",
            onClick: function () {
              for (var k = 0; k < ids.length; k++) {
                delete practiceState.pendingCheckIds[ids[k]];
                Storage.clearPracticeQuestion(ids[k]);
              }
              practiceState.currentIndex = 0;
              savePracticeCursor();
              renderPractice();
            }
          }
        ]
      });
    });

    var sWrongBtn = document.getElementById("practiceSessionWrongBtn");
    if (sWrongBtn) {
      sWrongBtn.addEventListener("click", function () {
        startPracticeSession({
          title: "Ôn lại các câu sai (" + wrongIdsInSession.length + " câu)",
          filterKey: "session-wrong",
          questionIds: wrongIdsInSession,
          startIndex: 0
        });
      });
    }

    var checkManualBtn = document.getElementById("manualCheckPracticeBtn");
    if (checkManualBtn) {
      checkManualBtn.addEventListener("click", function () {
        handleManualCheckPractice(q);
      });
    }
  }

  function isQuestionEvaluatedInPractice(q, rec, immediateMode) {
    if (!rec) return false;
    if (immediateMode) {
      if (q.type === "mcq") return Boolean(rec.selected);
      return Boolean(rec.statements && Object.keys(rec.statements).length > 0);
    }
    return Boolean(practiceState.pendingCheckIds[q.id]);
  }

  function renderPracticeMcqBody(q, rec, isEvaluated) {
    var letters = ["A", "B", "C", "D"];
    var selected = rec ? rec.selected : null;

    var optionsHtml = letters.map(function (lt) {
      var cls = "option-btn";
      if (isEvaluated) {
        if (lt === q.answer) cls += " correct";
        else if (lt === selected && selected !== q.answer) cls += " wrong";
      } else if (lt === selected) {
        cls += " selected";
      }

      return (
        '<button type="button" class="' + cls + '" data-action="select-practice-mcq" data-option="' + lt + '"' + (isEvaluated ? " disabled" : "") + '>' +
          '<span class="option-letter">' + lt + '</span>' +
          '<span class="option-text">' + esc(q.options[lt]) + '</span>' +
        '</button>'
      );
    }).join("");

    var feedbackHtml = "";
    if (isEvaluated && selected) {
      var isRight = selected === q.answer;
      feedbackHtml =
        '<div class="feedback-banner ' + (isRight ? "correct" : "wrong") + '">' +
          '<div class="feedback-headline">' +
            (isRight ? "CHÍNH XÁC! Bạn đã trả lời đúng." : "CHƯA CHÍNH XÁC! Hãy cố gắng nhé.") +
          '</div>' +
          '<div class="feedback-detail">' +
            (!isRight ? '<div><strong>Đáp án đúng:</strong> ' + ltLabel(q, q.answer) + '</div>' : '') +
            '<div style="margin-top:4px;">' + esc(q.referenceNote) + '</div>' +
          '</div>' +
        '</div>';
    } else if (!Storage.getSettings().showAnswerImmediately && selected && !isEvaluated) {
      feedbackHtml =
        '<div style="margin-top:16px;">' +
          '<button type="button" class="btn btn-navy" id="manualCheckPracticeBtn">Kiểm tra đáp án</button>' +
        '</div>';
    }

    return '<div class="options-list">' + optionsHtml + '</div>' + feedbackHtml;
  }

  function ltLabel(q, lt) {
    return esc(lt + ". " + (q.options[lt] || ""));
  }

  function renderPracticeTfBody(q, rec, immediateMode, isEvaluated) {
    var ansMap = (rec && rec.statements) ? rec.statements : {};
    var answeredAny = false;
    var answeredAll = true;
    var allCorrect = true;
    var correctStCount = 0;

    var listHtml = q.statements.map(function (st) {
      var val = ansMap[st.key];
      var hasVal = val === true || val === false;
      if (hasVal) answeredAny = true;
      else answeredAll = false;

      var itemEvaluated = immediateMode ? hasVal : isEvaluated;
      var stIsRight = hasVal && val === st.answer;
      if (hasVal) {
        if (stIsRight) correctStCount++;
        else allCorrect = false;
      } else {
        allCorrect = false;
      }

      var itemCls = "tf-item";
      if (itemEvaluated && hasVal) {
        itemCls += stIsRight ? " tf-correct" : " tf-wrong";
      }

      var trueCls = "tf-choice-btn";
      var falseCls = "tf-choice-btn";
      if (itemEvaluated && hasVal) {
        if (st.answer === true) trueCls += " correct";
        else if (val === true) trueCls += " wrong";
        if (st.answer === false) falseCls += " correct";
        else if (val === false) falseCls += " wrong";
      } else {
        if (val === true) trueCls += " selected";
        if (val === false) falseCls += " selected";
      }

      var stFeedback = "";
      if (itemEvaluated && hasVal) {
        stFeedback =
          '<div class="tf-item-feedback">' +
            '<strong style="color:' + (stIsRight ? "var(--green)" : "var(--red)") + ';">' +
              (stIsRight ? "CHÍNH XÁC! Bạn đã trả lời đúng." : "CHƯA CHÍNH XÁC! Hãy cố gắng nhé.") +
            '</strong> ' +
            '<span>' + esc(st.note) + '</span>' +
          '</div>';
      }

      var lockBtn = itemEvaluated && hasVal;

      return (
        '<div class="' + itemCls + '">' +
          '<div class="tf-item-row">' +
            '<div class="tf-statement-text">' +
              '<span class="tf-key-label">' + esc(st.key) + ')</span> ' + esc(st.text) +
            '</div>' +
            '<div class="tf-btn-group">' +
              '<button type="button" class="' + trueCls + '" data-action="select-practice-tf" data-key="' + esc(st.key) + '" data-val="true"' + (lockBtn ? " disabled" : "") + '>Đúng (Đ)</button>' +
              '<button type="button" class="' + falseCls + '" data-action="select-practice-tf" data-key="' + esc(st.key) + '" data-val="false"' + (lockBtn ? " disabled" : "") + '>Sai (S)</button>' +
            '</div>' +
          '</div>' +
          stFeedback +
        '</div>'
      );
    }).join("");

    var summaryHtml = "";
    if (!immediateMode && answeredAll && !isEvaluated) {
      summaryHtml =
        '<div style="margin-top:16px;">' +
          '<button type="button" class="btn btn-navy" id="manualCheckPracticeBtn">Kiểm tra đáp án (4 ý)</button>' +
        '</div>';
    } else if ((immediateMode && answeredAll) || (!immediateMode && isEvaluated && answeredAny)) {
      summaryHtml =
        '<div class="feedback-banner ' + (allCorrect && answeredAll ? "correct" : "wrong") + '">' +
          '<div class="feedback-headline">' +
            (allCorrect && answeredAll
              ? "CHÍNH XÁC! Bạn đã hoàn thành đúng cả 4/4 ý."
              : "Hoàn thành câu Đúng / Sai: Đúng " + correctStCount + "/4 ý.") +
          '</div>' +
          '<div class="feedback-detail">Bạn có thể bấm “Làm lại câu này” để thực hành lại bất cứ lúc nào.</div>' +
        '</div>';
    }

    return (
      '<p class="tf-instruction">Trong mỗi ý a), b), c), d) dưới đây, hãy chọn Đúng (Đ) hoặc Sai (S):</p>' +
      '<div class="tf-statements-list">' + listHtml + '</div>' +
      summaryHtml
    );
  }

  function handlePracticeMcqSelect(optionLetter) {
    var q = getQuestionById(practiceState.questionIds[practiceState.currentIndex]);
    if (!q || q.type !== "mcq") return;

    var prev = Storage.getPracticeAnswer(q.id);
    var attempts = prev ? (prev.attempts || 0) + 1 : 1;
    var isCorrect = optionLetter === q.answer;
    var immediateMode = Storage.getSettings().showAnswerImmediately;

    Storage.setPracticeAnswer(q.id, {
      type: "mcq",
      selected: optionLetter,
      isCorrect: isCorrect,
      attempts: attempts,
      updatedAt: Date.now()
    });

    if (immediateMode) {
      if (isCorrect) Audio.playCorrect();
      else Audio.playWrong();
    } else {
      Audio.playNeutralTick();
    }

    savePracticeCursor();
    renderPractice();
  }

  function handlePracticeTfSelect(stKey, val) {
    var q = getQuestionById(practiceState.questionIds[practiceState.currentIndex]);
    if (!q || q.type !== "tf") return;

    var prev = Storage.getPracticeAnswer(q.id);
    var statements = prev && prev.statements ? Object.assign({}, prev.statements) : {};
    statements[stKey] = val;

    var correctCount = 0;
    var answeredCount = 0;
    var hasAnyWrong = false;
    var targetSt = null;

    for (var i = 0; i < q.statements.length; i++) {
      var st = q.statements[i];
      if (st.key === stKey) targetSt = st;
      var chosen = statements[st.key];
      if (chosen === true || chosen === false) {
        answeredCount++;
        if (chosen === st.answer) correctCount++;
        else hasAnyWrong = true;
      }
    }

    var isComplete = answeredCount === q.statements.length;
    var isAllCorrect = isComplete && correctCount === q.statements.length;

    Storage.setPracticeAnswer(q.id, {
      type: "tf",
      statements: statements,
      isComplete: isComplete,
      correctCount: correctCount,
      isAllCorrect: isAllCorrect,
      hasAnyWrong: hasAnyWrong,
      attempts: (prev ? (prev.attempts || 0) : 0) + 1,
      updatedAt: Date.now()
    });

    var immediateMode = Storage.getSettings().showAnswerImmediately;
    if (immediateMode && targetSt) {
      if (val === targetSt.answer) Audio.playCorrect();
      else Audio.playWrong();
    } else {
      Audio.playNeutralTick();
    }

    savePracticeCursor();
    renderPractice();
  }

  function handleManualCheckPractice(q) {
    practiceState.pendingCheckIds[q.id] = true;
    var rec = Storage.getPracticeAnswer(q.id);
    if (q.type === "mcq") {
      if (rec && rec.isCorrect) Audio.playCorrect();
      else Audio.playWrong();
    } else {
      if (rec && rec.isAllCorrect) Audio.playCorrect();
      else Audio.playWrong();
    }
    renderPractice();
  }

  function savePracticeCursor() {
    Storage.setActivePractice({
      title: practiceState.title,
      filterKey: practiceState.filterKey,
      questionIds: practiceState.questionIds,
      currentIndex: practiceState.currentIndex
    });
  }

  // ==========================================================================
  // TRANG 5 – KIỂM TRA KIẾN THỨC
  // ==========================================================================

  function renderExamView() {
    var activeExam = Storage.getState().activeExam;
    if (activeExam && Array.isArray(activeExam.questionIds) && activeExam.questionIds.length > 0) {
      renderActiveExam(activeExam);
    } else {
      stopExamTimer();
      renderExamSetup();
    }
  }

  function getExamPoolQuestions() {
    var filterOpts = { type: examSetup.questionType };
    if (examSetup.scopeMode === "ch1" || examSetup.scopeMode === "ch2") {
      filterOpts.chapterId = examSetup.scopeMode;
    } else if (examSetup.scopeMode === "custom") {
      if (examSetup.selectedLessons.length === 0) return [];
      filterOpts.lessonIds = examSetup.selectedLessons;
    }
    return getQuestionsByFilter(filterOpts);
  }

  function getTargetExamCount(poolLen) {
    if (poolLen === 0) return 0;
    if (examSetup.countChoice === "all") return poolLen;
    var num = examSetup.countChoice === "custom" ? Number(examSetup.customCount) : Number(examSetup.countChoice);
    if (isNaN(num) || num < 1) num = 1;
    return Math.min(poolLen, Math.floor(num));
  }

  function renderExamSetup() {
    var pool = getExamPoolQuestions();
    var targetCount = getTargetExamCount(pool.length);
    var history = Storage.getExamHistory();

    var lessonChecksHtml = "";
    if (examSetup.scopeMode === "custom") {
      lessonChecksHtml =
        '<div class="lesson-checkbox-grid">' +
          DATA.lessons.map(function (l) {
            var checked = examSetup.selectedLessons.indexOf(l.id) !== -1;
            var cnt = getQuestionsByFilter({ lessonId: l.id, type: examSetup.questionType }).length;
            return (
              '<label class="lesson-check-item">' +
                '<input type="checkbox" data-action="toggle-exam-lesson" value="' + esc(l.id) + '"' + (checked ? " checked" : "") + ' />' +
                '<span><strong>' + esc(l.code) + ':</strong> ' + esc(l.title) + ' <span class="muted-text">(' + cnt + ' câu)</span></span>' +
              '</label>'
            );
          }).join("") +
        '</div>';
    }

    var historyHtml = "";
    if (history.length === 0) {
      historyHtml = '<p class="muted-text" style="margin:8px 0 0;">Chưa có lịch sử kiểm tra. Kết quả các lần làm bài sẽ được lưu tại đây.</p>';
    } else {
      historyHtml =
        '<div class="history-mini-list">' +
          history.map(function (h) {
            return (
              '<div class="history-mini-row">' +
                '<div>' +
                  '<div style="font-weight:700; color:var(--navy);">' + esc(h.title) + '</div>' +
                  '<div class="muted-text" style="font-size:0.86rem;">' +
                    esc(formatDateTime(h.createdAt)) + ' • ' + h.correctCount + '/' + h.totalQuestions + ' câu đúng (' + h.accuracyPercent + '%) • ' + formatDuration(h.durationSeconds) +
                  '</div>' +
                '</div>' +
                '<div style="display:flex; align-items:center; gap:8px;">' +
                  '<span class="badge ' + (h.score10 >= 8 ? "badge-green" : h.score10 >= 5 ? "" : "badge-red") + '">' + h.score10.toFixed(2) + '/10</span>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-action="view-result" data-id="' + esc(h.id) + '">Xem lại</button>' +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
        '<div style="margin-top:12px;">' +
          '<button type="button" class="btn btn-danger-outline btn-sm" id="clearHistoryBtn">Xóa lịch sử kiểm tra</button>' +
        '</div>';
    }

    appRoot.innerHTML =
      '<div class="view-fade">' +
        '<div class="section-header-bar">' +
          '<div class="page-title-wrap">' +
            '<h1>KIỂM TRA KIẾN THỨC</h1>' +
            '<p class="page-subtitle">Cấu hình đề thi thử giống bài kiểm tra thực tế: trộn câu hỏi, bấm giờ tùy chọn và tự động chấm điểm.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-outline" data-nav="home">Quay về trang chủ</button>' +
        '</div>' +

        '<div class="exam-setup-grid">' +
          '<section class="card">' +
            '<h2 class="card-title">Thiết lập bài kiểm tra</h2>' +

            '<div class="form-field" style="margin-top:14px;">' +
              '<span class="form-label">1. Phạm vi nội dung</span>' +
              '<div class="preset-pills">' +
                '<button type="button" class="pill-btn ' + (examSetup.scopeMode === "all" ? "active" : "") + '" data-action="exam-scope" data-val="all">Toàn bộ đề cương</button>' +
                '<button type="button" class="pill-btn ' + (examSetup.scopeMode === "ch1" ? "active" : "") + '" data-action="exam-scope" data-val="ch1">Chương I: Đại cương</button>' +
                '<button type="button" class="pill-btn ' + (examSetup.scopeMode === "ch2" ? "active" : "") + '" data-action="exam-scope" data-val="ch2">Chương II: Vẽ kĩ thuật</button>' +
                '<button type="button" class="pill-btn ' + (examSetup.scopeMode === "custom" ? "active" : "") + '" data-action="exam-scope" data-val="custom">Chọn từng bài</button>' +
              '</div>' +
              lessonChecksHtml +
            '</div>' +

            '<div class="form-field" style="margin-top:18px;">' +
              '<span class="form-label">2. Dạng câu hỏi</span>' +
              '<div class="preset-pills">' +
                '<button type="button" class="pill-btn ' + (examSetup.questionType === "all" ? "active" : "") + '" data-action="exam-type" data-val="all">Cả hai dạng (ABCD &amp; Đúng/Sai)</button>' +
                '<button type="button" class="pill-btn ' + (examSetup.questionType === "mcq" ? "active" : "") + '" data-action="exam-type" data-val="mcq">Chỉ 4 lựa chọn</button>' +
                '<button type="button" class="pill-btn ' + (examSetup.questionType === "tf" ? "active" : "") + '" data-action="exam-type" data-val="tf">Chỉ Đúng / Sai</button>' +
              '</div>' +
            '</div>' +

            '<div class="form-field" style="margin-top:18px;">' +
              '<span class="form-label">3. Số lượng câu hỏi (khả dụng: ' + pool.length + ' câu)</span>' +
              '<div class="preset-pills">' +
                ["10", "20", "30", "40", "all", "custom"].map(function (cVal) {
                  var label = cVal === "all" ? "Tất cả (" + pool.length + ")" : cVal === "custom" ? "Tùy chọn" : cVal + " câu";
                  return '<button type="button" class="pill-btn ' + (examSetup.countChoice === cVal ? "active" : "") + '" data-action="exam-count" data-val="' + cVal + '">' + label + '</button>';
                }).join("") +
              '</div>' +
              (examSetup.countChoice === "custom"
                ? '<div style="margin-top:10px; max-width:220px;"><input type="number" class="form-control" id="examCustomCountInput" min="1" max="' + Math.max(1, pool.length) + '" value="' + examSetup.customCount + '" /></div>'
                : '') +
            '</div>' +

            '<div class="form-field" style="margin-top:18px;">' +
              '<span class="form-label">4. Đồng hồ đếm ngược</span>' +
              '<div class="preset-pills">' +
                [
                  { v: "0", l: "Không giới hạn" },
                  { v: "15", l: "15 phút" },
                  { v: "30", l: "30 phút" },
                  { v: "45", l: "45 phút" },
                  { v: "custom", l: "Tùy chỉnh" }
                ].map(function (t) {
                  return '<button type="button" class="pill-btn ' + (examSetup.timePreset === t.v ? "active" : "") + '" data-action="exam-time" data-val="' + t.v + '">' + t.l + '</button>';
                }).join("") +
              '</div>' +
              (examSetup.timePreset === "custom"
                ? '<div style="margin-top:10px; display:flex; align-items:center; gap:8px; max-width:240px;"><input type="number" class="form-control" id="examCustomMinutesInput" min="1" max="180" value="' + examSetup.customMinutes + '" /><span>phút</span></div>'
                : '') +
            '</div>' +

            '<div style="margin-top:18px;">' +
              '<label class="checkbox-pill">' +
                '<input type="checkbox" id="examShuffleToggle"' + (examSetup.shuffleQuestions ? " checked" : "") + ' />' +
                '<span>Trộn ngẫu nhiên thứ tự câu hỏi khi vào thi</span>' +
              '</label>' +
            '</div>' +

            '<div style="margin-top:22px; padding-top:16px; border-top:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">' +
              '<span class="muted-text" style="font-size:0.95rem;">Đề thi gồm: <strong style="color:var(--navy);">' + targetCount + ' câu hỏi</strong> • Không hiện đáp án trong lúc làm.</span>' +
              '<button type="button" class="btn btn-primary btn-lg" id="beginExamBtn"' + (targetCount === 0 ? " disabled" : "") + '>BẮT ĐẦU LÀM BÀI KIỂM TRA</button>' +
            '</div>' +
          '</section>' +

          '<aside class="card">' +
            '<h2 class="card-title">Lịch sử các lần kiểm tra</h2>' +
            historyHtml +
          '</aside>' +
        '</div>' +
      '</div>';

    var customCntInput = document.getElementById("examCustomCountInput");
    if (customCntInput) {
      customCntInput.addEventListener("input", function (e) {
        examSetup.customCount = Number(e.target.value) || 1;
      });
    }
    var customMinInput = document.getElementById("examCustomMinutesInput");
    if (customMinInput) {
      customMinInput.addEventListener("input", function (e) {
        examSetup.customMinutes = Number(e.target.value) || 15;
      });
    }
    document.getElementById("examShuffleToggle").addEventListener("change", function (e) {
      examSetup.shuffleQuestions = e.target.checked;
    });

    document.getElementById("beginExamBtn").addEventListener("click", startNewExam);

    var clearHistBtn = document.getElementById("clearHistoryBtn");
    if (clearHistBtn) {
      clearHistBtn.addEventListener("click", function () {
        openModal({
          title: "Xóa lịch sử kiểm tra",
          bodyHtml: "<p style='margin:0;'>Bạn có chắc chắn muốn xóa toàn bộ lịch sử các lần kiểm tra đã lưu?</p>",
          buttons: [
            { label: "Hủy", className: "btn-outline" },
            {
              label: "Xóa lịch sử",
              className: "btn-danger-outline",
              onClick: function () {
                Storage.clearExamHistory();
                renderExamSetup();
              }
            }
          ]
        });
      });
    }
  }

  function startNewExam() {
    var pool = getExamPoolQuestions();
    var targetCount = getTargetExamCount(pool.length);
    if (targetCount <= 0) return;

    var chosen = examSetup.shuffleQuestions ? shuffleArray(pool).slice(0, targetCount) : pool.slice(0, targetCount);
    var mins = examSetup.timePreset === "custom" ? Math.max(1, Math.min(180, Number(examSetup.customMinutes) || 20)) : Number(examSetup.timePreset);
    var limitSeconds = mins > 0 ? mins * 60 : 0;

    var scopeTitle =
      examSetup.scopeMode === "all" ? "Kiểm tra tổng hợp Đề cương" :
      examSetup.scopeMode === "ch1" ? "Kiểm tra Chương I: Đại cương về công nghệ" :
      examSetup.scopeMode === "ch2" ? "Kiểm tra Chương II: Vẽ kĩ thuật" :
      "Kiểm tra tùy chọn (" + examSetup.selectedLessons.length + " bài)";

    var session = {
      id: "exam-" + Date.now(),
      title: scopeTitle + " (" + chosen.length + " câu)",
      config: Object.assign({}, examSetup, { resolvedMinutes: mins, resolvedCount: chosen.length }),
      questionIds: chosen.map(function (q) { return q.id; }),
      answers: {},
      flaggedIds: {},
      startedAt: Date.now(),
      elapsedSeconds: 0,
      durationLimitSeconds: limitSeconds,
      remainingSeconds: limitSeconds
    };

    examCurrentIndex = 0;
    Storage.setActiveExam(session);
    renderActiveExam(session);
  }

  function isExamQuestionAnswered(q, ans) {
    if (!ans) return false;
    if (q.type === "mcq") return Boolean(ans);
    if (q.type === "tf") {
      var cnt = 0;
      for (var i = 0; i < q.statements.length; i++) {
        var k = q.statements[i].key;
        if (ans[k] === true || ans[k] === false) cnt++;
      }
      return cnt === q.statements.length;
    }
    return false;
  }

  function isExamQuestionPartial(q, ans) {
    if (!ans || q.type !== "tf") return false;
    var cnt = 0;
    for (var i = 0; i < q.statements.length; i++) {
      var k = q.statements[i].key;
      if (ans[k] === true || ans[k] === false) cnt++;
    }
    return cnt > 0 && cnt < q.statements.length;
  }

  function stopExamTimer() {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  }

  function startExamTimerLoop() {
    stopExamTimer();
    examTimerHandle = setInterval(function () {
      var session = Storage.getState().activeExam;
      if (!session || currentView !== "exam") {
        stopExamTimer();
        return;
      }
      session.elapsedSeconds = (session.elapsedSeconds || 0) + 1;
      if (session.durationLimitSeconds > 0) {
        session.remainingSeconds = Math.max(0, (session.remainingSeconds || 0) - 1);
      }
      Storage.setActiveExam(session);

      var timerEl = document.getElementById("examTimerValue");
      var badgeEl = document.getElementById("examTimerBadge");
      if (timerEl) {
        timerEl.textContent = session.durationLimitSeconds > 0
          ? formatDuration(session.remainingSeconds)
          : formatDuration(session.elapsedSeconds);
      }
      if (badgeEl && session.durationLimitSeconds > 0) {
        badgeEl.classList.toggle("warning", session.remainingSeconds <= 120);
      }

      if (session.durationLimitSeconds > 0 && session.remainingSeconds <= 0) {
        stopExamTimer();
        submitExamSession(session, true);
      }
    }, 1000);
  }

  function renderActiveExam(session) {
    var ids = session.questionIds;
    if (examCurrentIndex >= ids.length) examCurrentIndex = ids.length - 1;
    if (examCurrentIndex < 0) examCurrentIndex = 0;

    var q = getQuestionById(ids[examCurrentIndex]);
    var lesson = getLessonById(q.lessonId);
    var answeredCount = 0;
    for (var i = 0; i < ids.length; i++) {
      var eq = getQuestionById(ids[i]);
      if (isExamQuestionAnswered(eq, session.answers[eq.id])) answeredCount++;
    }

    var pct = Math.round((answeredCount / ids.length) * 100);
    var isFlagged = Boolean(session.flaggedIds[q.id]);

    // Render body KHÔNG hiển thị đáp án đúng
    var bodyHtml = "";
    var userAns = session.answers[q.id];
    if (q.type === "mcq") {
      var letters = ["A", "B", "C", "D"];
      bodyHtml = '<div class="options-list">' +
        letters.map(function (lt) {
          var sel = userAns === lt;
          return (
            '<button type="button" class="option-btn ' + (sel ? "selected" : "") + '" data-action="select-exam-mcq" data-option="' + lt + '">' +
              '<span class="option-letter">' + lt + '</span>' +
              '<span class="option-text">' + esc(q.options[lt]) + '</span>' +
            '</button>'
          );
        }).join("") +
      '</div>';
    } else {
      var tfMap = userAns || {};
      bodyHtml =
        '<p class="tf-instruction">Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định dưới đây:</p>' +
        '<div class="tf-statements-list">' +
          q.statements.map(function (st) {
            var val = tfMap[st.key];
            return (
              '<div class="tf-item">' +
                '<div class="tf-item-row">' +
                  '<div class="tf-statement-text"><span class="tf-key-label">' + esc(st.key) + ')</span> ' + esc(st.text) + '</div>' +
                  '<div class="tf-btn-group">' +
                    '<button type="button" class="tf-choice-btn ' + (val === true ? "selected" : "") + '" data-action="select-exam-tf" data-key="' + esc(st.key) + '" data-val="true">Đúng (Đ)</button>' +
                    '<button type="button" class="tf-choice-btn ' + (val === false ? "selected" : "") + '" data-action="select-exam-tf" data-key="' + esc(st.key) + '" data-val="false">Sai (S)</button>' +
                  '</div>' +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>';
    }

    var navGridHtml = ids.map(function (qId, nIdx) {
      var nq = getQuestionById(qId);
      var ans = session.answers[qId];
      var cls = "nav-num-btn";
      if (nIdx === examCurrentIndex) cls += " current";
      if (isExamQuestionAnswered(nq, ans)) cls += " state-answered";
      else if (isExamQuestionPartial(nq, ans)) cls += " state-partial";
      if (session.flaggedIds[qId]) cls += " flagged";
      return '<button type="button" class="' + cls + '" data-action="jump-exam" data-index="' + nIdx + '">' + (nIdx + 1) + '</button>';
    }).join("");

    var isTimed = session.durationLimitSeconds > 0;
    var timerDisplay = isTimed ? formatDuration(session.remainingSeconds) : formatDuration(session.elapsedSeconds);
    var isWarning = isTimed && session.remainingSeconds <= 120;

    appRoot.innerHTML =
      '<div class="view-fade">' +
        '<div class="exam-timer-bar">' +
          '<div>' +
            '<div style="font-size:1.15rem; font-weight:700; color:var(--navy);">' + esc(session.title) + '</div>' +
            '<div class="muted-text" style="font-size:0.9rem;">Đã hoàn thành: <strong>' + answeredCount + ' / ' + ids.length + ' câu</strong> (' + pct + '%)</div>' +
          '</div>' +
          '<div style="display:flex; align-items:center; flex-wrap:wrap; gap:10px;">' +
            '<div class="timer-badge ' + (isWarning ? "warning" : "") + '" id="examTimerBadge">' +
              '<span>' + (isTimed ? "Còn lại:" : "Thời gian:") + '</span>' +
              '<span id="examTimerValue">' + timerDisplay + '</span>' +
            '</div>' +
            '<button type="button" class="btn btn-primary" id="submitExamBtn">NỘP BÀI</button>' +
            '<button type="button" class="btn btn-danger-outline btn-sm" id="cancelExamBtn">Hủy bài thi</button>' +
          '</div>' +
        '</div>' +

        '<div class="workspace-grid">' +
          '<article class="question-card">' +
            '<div class="question-meta-row">' +
              '<span class="question-number-heading">Câu ' + (examCurrentIndex + 1) + ' / ' + ids.length + '</span>' +
              '<div class="question-meta-tags">' +
                '<span class="badge">' + esc(lesson ? lesson.code : "") + '</span>' +
                '<span class="badge badge-neutral">' + (q.type === "mcq" ? "Nhiều lựa chọn" : "Đúng / Sai (4 ý)") + '</span>' +
                '<button type="button" class="btn btn-sm ' + (isFlagged ? "btn-secondary" : "btn-outline") + '" id="toggleFlagBtn">' +
                  (isFlagged ? "Đã đánh dấu xem lại" : "Đánh dấu xem lại") +
                '</button>' +
              '</div>' +
            '</div>' +

            '<h2 class="question-stem">' + esc(q.question) + '</h2>' +
            bodyHtml +

            '<div class="question-nav-actions">' +
              '<button type="button" class="btn btn-outline" id="prevExamBtn"' + (examCurrentIndex === 0 ? " disabled" : "") + '>CÂU TRƯỚC</button>' +
              '<button type="button" class="btn btn-primary" id="nextExamBtn"' + (examCurrentIndex >= ids.length - 1 ? " disabled" : "") + '>CÂU TIẾP THEO</button>' +
            '</div>' +
          '</article>' +

          '<aside class="navigator-card">' +
            '<h3 class="navigator-title">Phiếu trả lời (' + answeredCount + '/' + ids.length + ')</h3>' +
            '<div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
            '<div class="navigator-grid">' + navGridHtml + '</div>' +
            '<div class="navigator-legend">' +
              '<div class="legend-item"><span class="legend-swatch" style="background:var(--blue-light); border-color:var(--blue);"></span><span>Đã làm</span></div>' +
              '<div class="legend-item"><span class="legend-swatch" style="background:var(--amber-bg); border-color:var(--amber-border);"></span><span>Chưa đủ 4 ý</span></div>' +
              '<div class="legend-item"><span class="legend-swatch" style="background:var(--white);"></span><span>Chưa làm</span></div>' +
              '<div class="legend-item"><span class="legend-swatch" style="background:#D97706;"></span><span>Đánh dấu</span></div>' +
            '</div>' +
            '<div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border);">' +
              '<button type="button" class="btn btn-navy" id="sidebarSubmitExamBtn" style="width:100%;">NỘP BÀI KIỂM TRA</button>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div>';

    document.getElementById("prevExamBtn").addEventListener("click", function () {
      if (examCurrentIndex > 0) {
        examCurrentIndex--;
        renderActiveExam(Storage.getState().activeExam);
      }
    });
    document.getElementById("nextExamBtn").addEventListener("click", function () {
      if (examCurrentIndex < ids.length - 1) {
        examCurrentIndex++;
        renderActiveExam(Storage.getState().activeExam);
      }
    });
    document.getElementById("toggleFlagBtn").addEventListener("click", function () {
      var cur = Storage.getState().activeExam;
      if (cur.flaggedIds[q.id]) delete cur.flaggedIds[q.id];
      else cur.flaggedIds[q.id] = true;
      Storage.setActiveExam(cur);
      renderActiveExam(cur);
    });

    document.getElementById("submitExamBtn").addEventListener("click", confirmSubmitExam);
    document.getElementById("sidebarSubmitExamBtn").addEventListener("click", confirmSubmitExam);
    document.getElementById("cancelExamBtn").addEventListener("click", function () {
      openModal({
        title: "Hủy bài kiểm tra đang làm",
        bodyHtml: "<p style='margin:0;'>Nếu hủy bây giờ, bài làm hiện tại sẽ không được chấm điểm. Bạn có chắc chắn muốn thoát về màn hình thiết lập?</p>",
        buttons: [
          { label: "Tiếp tục làm bài", className: "btn-outline" },
          {
            label: "Hủy bài thi",
            className: "btn-danger-outline",
            onClick: function () {
              stopExamTimer();
              Storage.setActiveExam(null);
              renderExamSetup();
            }
          }
        ]
      });
    });

    startExamTimerLoop();
  }

  function confirmSubmitExam() {
    var session = Storage.getState().activeExam;
    if (!session) return;

    var incomplete = 0;
    for (var i = 0; i < session.questionIds.length; i++) {
      var q = getQuestionById(session.questionIds[i]);
      if (!isExamQuestionAnswered(q, session.answers[q.id])) incomplete++;
    }

    if (incomplete > 0) {
      openModal({
        title: "Cảnh báo: Bài thi chưa hoàn thành",
        bodyHtml:
          '<p style="margin:0 0 8px;">Bạn vẫn còn <strong style="color:var(--red);">' + incomplete + ' câu hỏi chưa trả lời</strong> (hoặc chưa chọn đủ 4 ý Đúng/Sai).</p>' +
          '<p style="margin:0; color:var(--gray);">Bạn nên rà soát lại trước khi nộp, hoặc nhấn “Vẫn nộp bài” để hệ thống chấm điểm ngay.</p>',
        buttons: [
          { label: "Quay lại làm tiếp", className: "btn-outline" },
          {
            label: "Vẫn nộp bài",
            className: "btn-primary",
            onClick: function () { submitExamSession(session, false); }
          }
        ]
      });
    } else {
      openModal({
        title: "Xác nhận nộp bài",
        bodyHtml: "<p style='margin:0;'>Bạn đã hoàn thành toàn bộ " + session.questionIds.length + " câu hỏi. Xác nhận nộp bài để chấm điểm và xem thống kê chi tiết?</p>",
        buttons: [
          { label: "Xem lại bài", className: "btn-outline" },
          {
            label: "Nộp bài ngay",
            className: "btn-primary",
            onClick: function () { submitExamSession(session, false); }
          }
        ]
      });
    }
  }

  function submitExamSession(session, timedOut) {
    stopExamTimer();
    var items = [];
    var correctCount = 0;
    var wrongCount = 0;
    var unansweredCount = 0;
    var partialCount = 0;
    var totalEarned = 0;
    var totalMax = session.questionIds.length;

    var lessonBucket = {};

    for (var i = 0; i < session.questionIds.length; i++) {
      var q = getQuestionById(session.questionIds[i]);
      var ans = session.answers[q.id];
      var lesson = getLessonById(q.lessonId);
      if (!lessonBucket[q.lessonId]) {
        lessonBucket[q.lessonId] = {
          lessonId: q.lessonId,
          code: lesson ? lesson.code : "",
          title: lesson ? lesson.title : "",
          number: lesson ? lesson.number : 99,
          total: 0,
          correctCount: 0,
          earned: 0
        };
      }
      lessonBucket[q.lessonId].total++;

      if (q.type === "mcq") {
        var isUnanswered = !ans;
        var isRight = !isUnanswered && ans === q.answer;
        var status = isUnanswered ? "unanswered" : isRight ? "correct" : "wrong";
        if (isUnanswered) unansweredCount++;
        else if (isRight) {
          correctCount++;
          totalEarned += 1;
          lessonBucket[q.lessonId].correctCount++;
          lessonBucket[q.lessonId].earned += 1;
        } else {
          wrongCount++;
        }

        Storage.markWrongFromExam(q.id, isRight);

        items.push({
          questionId: q.id,
          type: "mcq",
          lessonId: q.lessonId,
          userAnswer: ans || null,
          correctAnswer: q.answer,
          status: status,
          earned: isRight ? 1 : 0,
          max: 1
        });
      } else {
        var tfMap = ans || {};
        var stAnswered = 0;
        var stCorrect = 0;
        var stDetails = [];

        for (var s = 0; s < q.statements.length; s++) {
          var st = q.statements[s];
          var uVal = tfMap[st.key];
          var hasVal = uVal === true || uVal === false;
          var ok = hasVal && uVal === st.answer;
          if (hasVal) stAnswered++;
          if (ok) stCorrect++;
          stDetails.push({
            key: st.key,
            userValue: hasVal ? uVal : null,
            correctValue: st.answer,
            isCorrect: ok
          });
        }

        var tfStatus = stAnswered === 0 ? "unanswered" : (stAnswered === 4 && stCorrect === 4) ? "correct" : "wrong";
        var tfEarned = stCorrect * 0.25;
        totalEarned += tfEarned;
        lessonBucket[q.lessonId].earned += tfEarned;

        if (tfStatus === "unanswered") unansweredCount++;
        else if (tfStatus === "correct") {
          correctCount++;
          lessonBucket[q.lessonId].correctCount++;
        } else {
          wrongCount++;
          if (stCorrect > 0) partialCount++;
        }

        Storage.markWrongFromExam(q.id, tfStatus === "correct");

        items.push({
          questionId: q.id,
          type: "tf",
          lessonId: q.lessonId,
          userAnswer: tfMap,
          statementDetails: stDetails,
          correctStatements: stCorrect,
          answeredStatements: stAnswered,
          status: tfStatus,
          earned: tfEarned,
          max: 1
        });
      }
    }

    var lessonStats = Object.keys(lessonBucket).map(function (k) {
      return lessonBucket[k];
    }).sort(function (a, b) {
      return a.number - b.number;
    });

    var score10 = totalMax > 0 ? Math.round(((totalEarned / totalMax) * 10) * 100) / 100 : 0;
    var accuracyPercent = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;

    var resultObj = {
      id: "res-" + Date.now(),
      createdAt: Date.now(),
      timedOut: Boolean(timedOut),
      title: session.title,
      config: session.config,
      totalQuestions: totalMax,
      correctCount: correctCount,
      wrongCount: wrongCount,
      unansweredCount: unansweredCount,
      partialCount: partialCount,
      earnedPoints: Math.round(totalEarned * 100) / 100,
      maxPoints: totalMax,
      score10: score10,
      accuracyPercent: accuracyPercent,
      durationSeconds: session.elapsedSeconds || 0,
      lessonStats: lessonStats,
      items: items
    };

    Storage.setActiveExam(null);
    Storage.addExamResult(resultObj);
    currentResultId = resultObj.id;
    resultReviewFilter = "all";
    Audio.playFinish();
    navigateTo("results", { resultId: resultObj.id });
  }

  // ==========================================================================
  // TRANG 6 – KẾT QUẢ VÀ THỐNG KÊ
  // ==========================================================================

  function getGradeClassification(score10) {
    if (score10 >= 9.0) return { label: "Xuất sắc", cls: "badge-green" };
    if (score10 >= 8.0) return { label: "Giỏi", cls: "badge-green" };
    if (score10 >= 6.5) return { label: "Khá", cls: "" };
    if (score10 >= 5.0) return { label: "Trung bình", cls: "badge-amber" };
    return { label: "Cần ôn tập thêm", cls: "badge-red" };
  }

  function renderResultsView(targetId) {
    var history = Storage.getExamHistory();
    var result = targetId ? Storage.getExamResultById(targetId) : (history[0] || null);

    if (!result) {
      appRoot.innerHTML =
        '<div class="view-fade">' +
          '<div class="section-header-bar">' +
            '<div class="page-title-wrap"><h1>KẾT QUẢ VÀ THỐNG KÊ</h1></div>' +
            '<button type="button" class="btn btn-outline" data-nav="home">Quay về trang chủ</button>' +
          '</div>' +
          '<div class="empty-state">' +
            '<h2 style="margin:0 0 8px; color:var(--navy);">Chưa có dữ liệu kết quả kiểm tra</h2>' +
            '<p class="muted-text" style="margin:0 0 18px;">Hãy hoàn thành một bài kiểm tra kiến thức để xem điểm số, biểu đồ thống kê và bảng phân tích từng câu.</p>' +
            '<button type="button" class="btn btn-primary" data-nav="exam">Đi tới Kiểm tra kiến thức</button>' +
          '</div>' +
        '</div>';
      return;
    }

    currentResultId = result.id;
    var grade = getGradeClassification(result.score10);

    var wrongOrMissingIds = result.items.filter(function (it) {
      return it.status !== "correct";
    }).map(function (it) {
      return it.questionId;
    });

    var filteredItems = result.items.filter(function (it) {
      if (resultReviewFilter === "all") return true;
      return it.status === resultReviewFilter;
    });

    var historySelectHtml = "";
    if (history.length > 1) {
      historySelectHtml =
        '<div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">' +
          '<label for="resultHistorySelect" style="font-weight:700; color:var(--navy); font-size:0.94rem;">Lần kiểm tra:</label>' +
          '<select class="form-control" id="resultHistorySelect" style="width:auto; min-width:240px;">' +
            history.map(function (h) {
              return '<option value="' + esc(h.id) + '"' + (h.id === result.id ? " selected" : "") + '>' + esc(formatDateTime(h.createdAt) + " — " + h.score10.toFixed(2) + "đ (" + h.totalQuestions + " câu)") + '</option>';
            }).join("") +
          '</select>' +
        '</div>';
    }

    var tableRowsHtml = "";
    var mobileCardsHtml = "";

    for (var i = 0; i < filteredItems.length; i++) {
      var item = filteredItems[i];
      var q = getQuestionById(item.questionId);
      if (!q) continue;
      var lesson = getLessonById(q.lessonId);
      var origIdx = result.items.indexOf(item) + 1;

      var statusBadge =
        item.status === "correct"
          ? '<span class="badge badge-green">Đúng</span>'
          : item.status === "unanswered"
            ? '<span class="badge badge-neutral">Chưa trả lời</span>'
            : (item.type === "tf" && item.correctStatements > 0)
              ? '<span class="badge badge-amber">Sai (' + item.correctStatements + '/4 ý)</span>'
              : '<span class="badge badge-red">Sai</span>';

      var userCellHtml = "";
      var correctCellHtml = "";
      var noteHtml = "";

      if (q.type === "mcq") {
        userCellHtml = item.userAnswer ? esc(item.userAnswer + ". " + q.options[item.userAnswer]) : '<span class="muted-text">Chưa chọn</span>';
        correctCellHtml = '<strong style="color:var(--green);">' + esc(q.answer + ". " + q.options[q.answer]) + '</strong>';
        noteHtml = esc(q.referenceNote);
      } else {
        userCellHtml = '<ul class="tf-review-sublist">' +
          item.statementDetails.map(function (sd) {
            var uTxt = sd.userValue === true ? "Đúng (Đ)" : sd.userValue === false ? "Sai (S)" : "Chưa chọn";
            var color = sd.userValue === null ? "var(--gray)" : sd.isCorrect ? "var(--green)" : "var(--red)";
            return '<li><strong>' + esc(sd.key) + ')</strong> <span style="color:' + color + '; font-weight:700;">' + uTxt + '</span></li>';
          }).join("") +
        '</ul>';

        correctCellHtml = '<ul class="tf-review-sublist">' +
          item.statementDetails.map(function (sd) {
            return '<li><strong>' + esc(sd.key) + ')</strong> <strong style="color:var(--green);">' + (sd.correctValue ? "Đúng (Đ)" : "Sai (S)") + '</strong></li>';
          }).join("") +
        '</ul>';

        noteHtml = q.statements.map(function (st) {
          return '<div style="margin-bottom:4px;"><strong>' + esc(st.key) + ')</strong> ' + esc(st.note) + '</div>';
        }).join("");
      }

      tableRowsHtml +=
        '<tr>' +
          '<td style="white-space:nowrap;"><strong>Câu ' + origIdx + '</strong><div class="muted-text" style="font-size:0.84rem;">' + esc(lesson ? lesson.code : "") + '</div></td>' +
          '<td>' + esc(q.question) + '<div class="muted-text" style="font-size:0.84rem; margin-top:4px;">' + esc(q.sourceLabel) + '</div></td>' +
          '<td>' + userCellHtml + '</td>' +
          '<td>' + correctCellHtml + '</td>' +
          '<td>' + statusBadge + '</td>' +
          '<td style="font-size:0.92rem;">' + noteHtml + '</td>' +
        '</tr>';

      mobileCardsHtml +=
        '<div class="review-mobile-card">' +
          '<div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">' +
            '<strong>Câu ' + origIdx + ' • ' + esc(lesson ? lesson.code : "") + '</strong>' +
            statusBadge +
          '</div>' +
          '<div style="font-weight:700; color:var(--navy); margin-bottom:8px;">' + esc(q.question) + '</div>' +
          '<div style="font-size:0.94rem; margin-bottom:6px;"><strong>Bạn chọn:</strong> ' + userCellHtml + '</div>' +
          '<div style="font-size:0.94rem; margin-bottom:6px;"><strong>Đáp án đúng:</strong> ' + correctCellHtml + '</div>' +
          '<div class="muted-text" style="font-size:0.9rem; border-top:1px solid var(--border); padding-top:6px;">' + noteHtml + '</div>' +
        '</div>';
    }

    appRoot.innerHTML =
      '<div class="view-fade">' +
        '<div class="section-header-bar">' +
          '<div class="page-title-wrap">' +
            '<h1>KẾT QUẢ VÀ THỐNG KÊ</h1>' +
            '<p class="page-subtitle">' + esc(result.title) + ' • Hoàn thành lúc ' + esc(formatDateTime(result.createdAt)) + (result.timedOut ? " (Hết giờ tự động nộp)" : "") + '</p>' +
          '</div>' +
          '<div style="display:flex; align-items:center; flex-wrap:wrap; gap:10px;">' +
            historySelectHtml +
            '<button type="button" class="btn btn-outline" data-nav="home">Quay về trang chủ</button>' +
          '</div>' +
        '</div>' +

        '<section class="result-hero">' +
          '<div class="result-top-grid">' +
            '<div class="score-box">' +
              '<div class="score-box-label">ĐIỂM SỐ CỦA BẠN</div>' +
              '<div class="score-box-num">' + result.score10.toFixed(2) + '</div>' +
              '<div class="score-box-scale">Thang điểm 10 (' + result.earnedPoints + '/' + result.maxPoints + ' điểm phần)</div>' +
              '<div style="margin-top:10px;"><span class="badge ' + grade.cls + '">' + esc(grade.label) + '</span></div>' +
            '</div>' +

            '<div>' +
              '<div class="result-metrics-grid">' +
                '<div class="result-metric-item">' +
                  '<div class="result-metric-label">Tổng số câu hỏi</div>' +
                  '<div class="result-metric-val">' + result.totalQuestions + ' câu</div>' +
                '</div>' +
                '<div class="result-metric-item">' +
                  '<div class="result-metric-label">Số câu trả lời đúng</div>' +
                  '<div class="result-metric-val" style="color:var(--green);">' + result.correctCount + ' câu</div>' +
                '</div>' +
                '<div class="result-metric-item">' +
                  '<div class="result-metric-label">Số câu trả lời sai</div>' +
                  '<div class="result-metric-val" style="color:var(--red);">' + result.wrongCount + ' câu</div>' +
                  (result.partialCount > 0 ? '<div class="muted-text" style="font-size:0.82rem;">Gồm ' + result.partialCount + ' câu Đ/S đạt một phần</div>' : '') +
                '</div>' +
                '<div class="result-metric-item">' +
                  '<div class="result-metric-label">Số câu chưa trả lời</div>' +
                  '<div class="result-metric-val" style="color:var(--gray);">' + result.unansweredCount + ' câu</div>' +
                '</div>' +
                '<div class="result-metric-item">' +
                  '<div class="result-metric-label">Tỷ lệ chính xác</div>' +
                  '<div class="result-metric-val" style="color:var(--blue);">' + result.accuracyPercent + '%</div>' +
                '</div>' +
                '<div class="result-metric-item">' +
                  '<div class="result-metric-label">Thời gian hoàn thành</div>' +
                  '<div class="result-metric-val">' + formatDuration(result.durationSeconds) + '</div>' +
                '</div>' +
              '</div>' +

              '<div style="margin-top:16px; display:flex; flex-wrap:wrap; gap:10px;">' +
                '<button type="button" class="btn btn-primary" id="retakeExamBtn">LÀM LẠI BÀI</button>' +
                '<button type="button" class="btn btn-secondary" id="reviewWrongFromResultBtn"' + (wrongOrMissingIds.length === 0 ? " disabled" : "") + '>' +
                  'ÔN TẬP CÂU SAI (' + wrongOrMissingIds.length + ')' +
                '</button>' +
                '<button type="button" class="btn btn-outline" data-nav="exam">Tạo bài kiểm tra mới</button>' +
                '<button type="button" class="btn btn-outline" data-nav="home">Quay về trang chủ</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="charts-grid">' +
          '<div class="card">' +
            '<h2 class="card-title">Biểu đồ tỷ lệ kết quả</h2>' +
            Charts.renderDonutChart(result) +
          '</div>' +
          '<div class="card">' +
            '<h2 class="card-title">Thống kê theo từng bài học</h2>' +
            Charts.renderLessonBarChart(result.lessonStats) +
          '</div>' +
        '</section>' +

        '<section class="card">' +
          '<div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">' +
            '<h2 class="card-title" style="margin:0;">Bảng xem lại từng câu</h2>' +
            '<div class="preset-pills">' +
              '<button type="button" class="pill-btn ' + (resultReviewFilter === "all" ? "active" : "") + '" data-action="result-filter" data-val="all">Tất cả (' + result.totalQuestions + ')</button>' +
              '<button type="button" class="pill-btn ' + (resultReviewFilter === "wrong" ? "active" : "") + '" data-action="result-filter" data-val="wrong">Câu sai (' + result.wrongCount + ')</button>' +
              '<button type="button" class="pill-btn ' + (resultReviewFilter === "correct" ? "active" : "") + '" data-action="result-filter" data-val="correct">Câu đúng (' + result.correctCount + ')</button>' +
              '<button type="button" class="pill-btn ' + (resultReviewFilter === "unanswered" ? "active" : "") + '" data-action="result-filter" data-val="unanswered">Chưa trả lời (' + result.unansweredCount + ')</button>' +
            '</div>' +
          '</div>' +

          (filteredItems.length === 0
            ? '<div class="empty-state" style="margin-top:16px;"><p style="margin:0;">Không có câu hỏi nào thuộc nhóm lọc này.</p></div>'
            : '<div class="review-table-wrap">' +
                '<table class="review-table">' +
                  '<thead>' +
                    '<tr>' +
                      '<th>Câu</th>' +
                      '<th>Nội dung câu hỏi</th>' +
                      '<th>Câu trả lời của bạn</th>' +
                      '<th>Đáp án chính xác</th>' +
                      '<th>Trạng thái</th>' +
                      '<th>Giải thích / Tài liệu</th>' +
                    '</tr>' +
                  '</thead>' +
                  '<tbody>' + tableRowsHtml + '</tbody>' +
                '</table>' +
              '</div>' +
              '<div class="review-mobile-cards">' + mobileCardsHtml + '</div>'
          ) +
        '</section>' +
      '</div>';

    var histSel = document.getElementById("resultHistorySelect");
    if (histSel) {
      histSel.addEventListener("change", function (e) {
        resultReviewFilter = "all";
        renderResultsView(e.target.value);
      });
    }

    document.getElementById("retakeExamBtn").addEventListener("click", function () {
      if (result.config) {
        examSetup = Object.assign({}, examSetup, result.config);
      }
      startNewExam();
      navigateTo("exam");
    });

    document.getElementById("reviewWrongFromResultBtn").addEventListener("click", function () {
      if (wrongOrMissingIds.length === 0) return;
      startPracticeSession({
        title: "Ôn tập câu sai từ bài kiểm tra (" + wrongOrMissingIds.length + " câu)",
        filterKey: "exam-wrong-" + result.id,
        questionIds: wrongOrMissingIds,
        startIndex: 0
      });
    });
  }

  // ==========================================================================
  // LẮNG NGHE SỰ KIỆN TOÀN CỤC (EVENT DELEGATION)
  // ==========================================================================

  document.addEventListener("click", function (e) {
    var navTarget = e.target.closest("[data-nav]");
    if (navTarget) {
      var view = navTarget.getAttribute("data-nav");
      navigateTo(view);
      return;
    }

    var actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    var action = actionEl.getAttribute("data-action");

    if (action === "practice-chapter") {
      var chId = actionEl.getAttribute("data-chapter");
      var ch = getChapterById(chId);
      var qs = getQuestionsByFilter({ chapterId: chId });
      startPracticeSession({
        title: ch ? ch.code + ": " + ch.title : "Ôn tập theo chương",
        filterKey: "chapter-" + chId,
        questionIds: qs.map(function (q) { return q.id; }),
        startIndex: 0
      });
    } else if (action === "catalog-chapter") {
      catalogFilter.chapterId = actionEl.getAttribute("data-chapter");
      navigateTo("catalog");
    } else if (action === "start-lesson") {
      var lessonId = actionEl.getAttribute("data-lesson");
      var lesson = getLessonById(lessonId);
      var lqs = getQuestionsByFilter({ lessonId: lessonId, type: catalogFilter.type, keyword: catalogFilter.keyword });
      startPracticeSession({
        title: lesson ? lesson.code + ": " + lesson.title : "Ôn tập bài học",
        filterKey: "lesson-" + lessonId + "-" + catalogFilter.type,
        questionIds: lqs.map(function (q) { return q.id; }),
        startIndex: 0
      });
    } else if (action === "jump-practice") {
      practiceState.currentIndex = Number(actionEl.getAttribute("data-index")) || 0;
      savePracticeCursor();
      renderPractice();
    } else if (action === "select-practice-mcq") {
      handlePracticeMcqSelect(actionEl.getAttribute("data-option"));
    } else if (action === "select-practice-tf") {
      handlePracticeTfSelect(
        actionEl.getAttribute("data-key"),
        actionEl.getAttribute("data-val") === "true"
      );
    } else if (action === "exam-scope") {
      examSetup.scopeMode = actionEl.getAttribute("data-val");
      if (examSetup.scopeMode === "custom" && examSetup.selectedLessons.length === 0) {
        examSetup.selectedLessons = DATA.lessons.slice(0, 3).map(function (l) { return l.id; });
      }
      renderExamSetup();
    } else if (action === "exam-type") {
      examSetup.questionType = actionEl.getAttribute("data-val");
      renderExamSetup();
    } else if (action === "exam-count") {
      examSetup.countChoice = actionEl.getAttribute("data-val");
      renderExamSetup();
    } else if (action === "exam-time") {
      examSetup.timePreset = actionEl.getAttribute("data-val");
      renderExamSetup();
    } else if (action === "select-exam-mcq") {
      var exSession = Storage.getState().activeExam;
      if (!exSession) return;
      var qId = exSession.questionIds[examCurrentIndex];
      exSession.answers[qId] = actionEl.getAttribute("data-option");
      Storage.setActiveExam(exSession);
      Audio.playNeutralTick();
      renderActiveExam(exSession);
    } else if (action === "select-exam-tf") {
      var curSession = Storage.getState().activeExam;
      if (!curSession) return;
      var curQId = curSession.questionIds[examCurrentIndex];
      var curMap = curSession.answers[curQId] ? Object.assign({}, curSession.answers[curQId]) : {};
      curMap[actionEl.getAttribute("data-key")] = actionEl.getAttribute("data-val") === "true";
      curSession.answers[curQId] = curMap;
      Storage.setActiveExam(curSession);
      Audio.playNeutralTick();
      renderActiveExam(curSession);
    } else if (action === "jump-exam") {
      examCurrentIndex = Number(actionEl.getAttribute("data-index")) || 0;
      renderActiveExam(Storage.getState().activeExam);
    } else if (action === "view-result") {
      currentResultId = actionEl.getAttribute("data-id");
      resultReviewFilter = "all";
      navigateTo("results", { resultId: currentResultId });
    } else if (action === "result-filter") {
      resultReviewFilter = actionEl.getAttribute("data-val");
      renderResultsView(currentResultId);
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target && e.target.getAttribute("data-action") === "toggle-exam-lesson") {
      var lid = e.target.value;
      var idx = examSetup.selectedLessons.indexOf(lid);
      if (e.target.checked && idx === -1) examSetup.selectedLessons.push(lid);
      else if (!e.target.checked && idx !== -1) examSetup.selectedLessons.splice(idx, 1);
      renderExamSetup();
    }
  });

  headerAudioToggle.addEventListener("click", function () {
    var next = Audio.toggleEnabled();
    Storage.updateSettings({ soundEnabled: next });
  });

  headerVolumeSlider.addEventListener("input", function (e) {
    var val = Audio.setVolume(e.target.value);
    Storage.updateSettings({ soundVolume: val });
  });

  mobileMenuBtn.addEventListener("click", function () {
    var willOpen = mobileDrawer.hidden;
    mobileDrawer.hidden = !willOpen;
    mobileMenuBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
  });

  // ==========================================================================
  // KHỞI TẠO HỆ THỐNG
  // ==========================================================================

  function bootstrap() {
    var savedState = Storage.getState();
    Audio.onChange(syncAudioUI);
    Audio.init(savedState.settings);

    currentResultId = savedState.lastExamResultId;

    // Khôi phục đúng màn hình người dùng đang học khi tải lại trang
    var initialView = savedState.lastView || "home";
    if (initialView === "practice") {
      initDefaultPracticeSession();
    } else if (initialView === "results" && Storage.getExamHistory().length === 0) {
      initialView = "home";
    }

    navigateTo(initialView);
  }

  bootstrap();
})(window);
