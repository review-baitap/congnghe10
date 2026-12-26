/**
 * HỆ THỐNG LƯU TRỮ TIẾN ĐỘ HỌC TẬP & LỊCH SỬ KIỂM TRA (LOCALSTORAGE)
 */

(function (global) {
  "use strict";

  var STORAGE_KEY = "congnghe10_ontap_state_v1";

  function createDefaultState() {
    return {
      settings: {
        soundEnabled: true,
        soundVolume: 65,
        showAnswerImmediately: true
      },
      practiceProgress: {},
      wrongBank: {},
      examHistory: [],
      activePractice: null,
      activeExam: null,
      lastView: "home",
      lastExamResultId: null
    };
  }

  var memoryFallback = createDefaultState();

  function loadState() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      var parsed = JSON.parse(raw);
      var def = createDefaultState();
      return {
        settings: Object.assign({}, def.settings, parsed.settings || {}),
        practiceProgress: parsed.practiceProgress && typeof parsed.practiceProgress === "object" ? parsed.practiceProgress : {},
        wrongBank: parsed.wrongBank && typeof parsed.wrongBank === "object" ? parsed.wrongBank : {},
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
        activePractice: parsed.activePractice || null,
        activeExam: parsed.activeExam || null,
        lastView: parsed.lastView || "home",
        lastExamResultId: parsed.lastExamResultId || null
      };
    } catch (e) {
      return memoryFallback;
    }
  }

  var state = loadState();

  function saveState() {
    memoryFallback = state;
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Fallback kept in memory if quota/storage blocked
    }
  }

  global.StudyStorage = {
    getState: function () {
      return state;
    },
    getSettings: function () {
      return state.settings;
    },
    updateSettings: function (partial) {
      state.settings = Object.assign({}, state.settings, partial || {});
      saveState();
      return state.settings;
    },
    getPracticeAnswer: function (questionId) {
      return state.practiceProgress[questionId] || null;
    },
    setPracticeAnswer: function (questionId, record) {
      state.practiceProgress[questionId] = record;
      // Update wrong bank automatically
      if (record.type === "mcq") {
        if (record.isCorrect) {
          delete state.wrongBank[questionId];
        } else {
          state.wrongBank[questionId] = Date.now();
        }
      } else if (record.type === "tf") {
        var ans = record.statements || {};
        var hasWrong = Boolean(record.hasAnyWrong);
        if (record.isComplete && record.isAllCorrect) {
          delete state.wrongBank[questionId];
        } else if (hasWrong) {
          state.wrongBank[questionId] = Date.now();
        } else if (Object.keys(ans).length === 0) {
          // Reset single question
        }
      }
      saveState();
    },
    clearPracticeQuestion: function (questionId) {
      delete state.practiceProgress[questionId];
      saveState();
    },
    clearAllPractice: function () {
      state.practiceProgress = {};
      state.activePractice = null;
      saveState();
    },
    markWrongFromExam: function (questionId, isPerfect) {
      if (isPerfect) {
        delete state.wrongBank[questionId];
      } else {
        state.wrongBank[questionId] = Date.now();
      }
      saveState();
    },
    getWrongQuestionIds: function () {
      return Object.keys(state.wrongBank);
    },
    clearWrongBank: function () {
      state.wrongBank = {};
      saveState();
    },
    setActivePractice: function (session) {
      state.activePractice = session;
      saveState();
    },
    setActiveExam: function (examSession) {
      state.activeExam = examSession;
      saveState();
    },
    addExamResult: function (resultObj) {
      state.examHistory.unshift(resultObj);
      if (state.examHistory.length > 40) {
        state.examHistory = state.examHistory.slice(0, 40);
      }
      state.lastExamResultId = resultObj.id;
      saveState();
    },
    getExamResultById: function (id) {
      for (var i = 0; i < state.examHistory.length; i++) {
        if (state.examHistory[i].id === id) return state.examHistory[i];
      }
      return null;
    },
    getExamHistory: function () {
      return state.examHistory;
    },
    clearExamHistory: function () {
      state.examHistory = [];
      state.lastExamResultId = null;
      saveState();
    },
    setNavigationState: function (view, resultId) {
      state.lastView = view;
      if (resultId !== undefined) {
        state.lastExamResultId = resultId;
      }
      saveState();
    }
  };
})(window);
