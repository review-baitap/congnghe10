/**
 * HỆ THỐNG ÂM THANH PHẢN HỒI BẰNG WEB AUDIO API
 * - Không phụ thuộc tệp âm thanh ngoài.
 * - Tự động xử lý chính sách autoplay của trình duyệt khi có tương tác đầu tiên.
 * - Hai âm thanh Đúng / Sai khác biệt rõ ràng, âm lượng dễ chịu.
 */

(function (global) {
  "use strict";

  var audioCtx = null;
  var enabled = true;
  var volume = 65; // 0..100
  var listeners = [];
  var unlockBound = false;

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i]({ enabled: enabled, volume: volume });
      } catch (e) {
        // Ignore subscriber error
      }
    }
  }

  function getOrCreateContext() {
    if (audioCtx) return audioCtx;
    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch (e) {
      audioCtx = null;
    }
    return audioCtx;
  }

  function unlockAudio() {
    var ctx = getOrCreateContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      try {
        ctx.resume();
      } catch (e) {
        // Will retry on next interaction
      }
    }
  }

  function bindGlobalUnlock() {
    if (unlockBound || typeof document === "undefined") return;
    unlockBound = true;
    var events = ["pointerdown", "touchstart", "keydown", "click"];
    var handler = function () {
      unlockAudio();
    };
    for (var i = 0; i < events.length; i++) {
      document.addEventListener(events[i], handler, { passive: true, capture: true });
    }
  }

  function withReadyContext(fn) {
    if (!enabled || volume <= 0) return;
    var ctx = getOrCreateContext();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      try {
        ctx.resume().then(function () {
          fn(ctx);
        }).catch(function () {});
      } catch (e) {
        // Ignore if browser blocks outside gesture
      }
    } else {
      fn(ctx);
    }
  }

  function getGainScale() {
    // Keep ceiling gentle so audio is pleasant and never harsh
    return (Math.max(0, Math.min(100, volume)) / 100) * 0.22;
  }

  function scheduleTone(ctx, opts) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    var start = opts.startTime;
    var duration = opts.duration;
    var peak = Math.max(0.0001, opts.peakGain);

    osc.type = opts.type || "sine";
    osc.frequency.setValueAtTime(opts.freqStart, start);
    if (opts.freqEnd && opts.freqEnd !== opts.freqStart) {
      osc.frequency.exponentialRampToValueAtTime(opts.freqEnd, start + duration);
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(peak, start + (opts.attack || 0.015));
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    if (opts.lowpass) {
      var filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(opts.lowpass, start);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }

    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  /**
   * Âm thanh trả lời ĐÚNG: chuỗi nốt tăng dần tươi sáng (C5 -> E5 -> G5)
   */
  function playCorrect() {
    withReadyContext(function (ctx) {
      var now = ctx.currentTime + 0.01;
      var scale = getGainScale();
      // Crisp ascending major triad chime
      scheduleTone(ctx, {
        type: "sine",
        freqStart: 523.25, // C5
        duration: 0.13,
        startTime: now,
        peakGain: scale * 0.85,
        attack: 0.012
      });
      scheduleTone(ctx, {
        type: "sine",
        freqStart: 659.25, // E5
        duration: 0.14,
        startTime: now + 0.075,
        peakGain: scale * 0.9,
        attack: 0.012
      });
      scheduleTone(ctx, {
        type: "triangle",
        freqStart: 783.99, // G5
        duration: 0.26,
        startTime: now + 0.15,
        peakGain: scale * 0.72,
        attack: 0.014,
        lowpass: 2600
      });
    });
  }

  /**
   * Âm thanh trả lời SAI: hai nốt trầm đi xuống nhẹ nhàng (D4 -> A3), không chói tai
   */
  function playWrong() {
    withReadyContext(function (ctx) {
      var now = ctx.currentTime + 0.01;
      var scale = getGainScale();
      scheduleTone(ctx, {
        type: "triangle",
        freqStart: 293.66, // D4
        freqEnd: 261.63,
        duration: 0.15,
        startTime: now,
        peakGain: scale * 0.75,
        attack: 0.014,
        lowpass: 850
      });
      scheduleTone(ctx, {
        type: "triangle",
        freqStart: 220.0, // A3
        freqEnd: 196.0,   // G3
        duration: 0.24,
        startTime: now + 0.12,
        peakGain: scale * 0.78,
        attack: 0.015,
        lowpass: 720
      });
    });
  }

  /**
   * Âm thanh nhẹ khi hoàn thành bài kiểm tra
   */
  function playFinish() {
    withReadyContext(function (ctx) {
      var now = ctx.currentTime + 0.01;
      var scale = getGainScale();
      var notes = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < notes.length; i++) {
        scheduleTone(ctx, {
          type: "sine",
          freqStart: notes[i],
          duration: i === notes.length - 1 ? 0.34 : 0.14,
          startTime: now + i * 0.08,
          peakGain: scale * 0.65,
          attack: 0.012
        });
      }
    });
  }

  /**
   * Âm thanh click trung tính cho chế độ kiểm tra (không lộ đúng/sai)
   */
  function playNeutralTick() {
    withReadyContext(function (ctx) {
      var now = ctx.currentTime;
      var scale = getGainScale();
      scheduleTone(ctx, {
        type: "sine",
        freqStart: 540,
        duration: 0.04,
        startTime: now,
        peakGain: scale * 0.2,
        attack: 0.005
      });
    });
  }

  bindGlobalUnlock();

  global.StudyAudio = {
    init: function (settings) {
      if (settings && typeof settings.soundEnabled === "boolean") {
        enabled = settings.soundEnabled;
      }
      if (settings && typeof settings.soundVolume === "number") {
        volume = Math.max(0, Math.min(100, settings.soundVolume));
      }
      notify();
    },
    isEnabled: function () {
      return enabled;
    },
    setEnabled: function (val) {
      enabled = Boolean(val);
      unlockAudio();
      notify();
      return enabled;
    },
    toggleEnabled: function () {
      return this.setEnabled(!enabled);
    },
    getVolume: function () {
      return volume;
    },
    setVolume: function (val) {
      var num = Number(val);
      if (!isNaN(num)) {
        volume = Math.max(0, Math.min(100, Math.round(num)));
      }
      unlockAudio();
      notify();
      return volume;
    },
    onChange: function (cb) {
      if (typeof cb === "function") {
        listeners.push(cb);
      }
    },
    playCorrect: playCorrect,
    playWrong: playWrong,
    playFinish: playFinish,
    playNeutralTick: playNeutralTick
  };
})(window);
