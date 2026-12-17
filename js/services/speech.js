/**
 * 音声読み上げ（ブラウザの Web Speech API）。
 * 対応していない環境では supported = false になり、🔊 ボタンは表示されない。
 */
(function () {
  'use strict';

  const synth = window.speechSynthesis;

  const speech = {
    supported: !!(synth && window.SpeechSynthesisUtterance),
    voice: null,

    init() {
      if (!speech.supported) return;
      const pick = () => {
        const voices = synth.getVoices() || [];
        speech.voice = voices.find((v) => /^ja([-_]|$)/i.test(v.lang)) || null;
      };
      pick();
      if ('onvoiceschanged' in synth) synth.onvoiceschanged = pick;
    },

    hasJapaneseVoice() {
      return !!speech.voice;
    },

    speak(text) {
      if (!speech.supported || !text) return;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP';
      if (speech.voice) u.voice = speech.voice;
      u.rate = IJC.Store.state.settings.speechRate || 0.9;
      synth.speak(u);
    },

    stop() {
      if (speech.supported) synth.cancel();
    }
  };

  IJC.services.speech = speech;
})();
