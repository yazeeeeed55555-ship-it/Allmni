import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, Volume2, CheckCircle, Star, Sparkles, AlertCircle, BookOpen, User } from 'lucide-react';

const PLAYERS = [
  { id: 1, name: 'عبد الرحمن', avatar: '👦🏻', stars: 0 },
  { id: 2, name: 'محمد', avatar: '🧒🏻', stars: 0 }
];

const STAGES = [
  {
    id: 1,
    type: 'verse',
    text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    cleanText: 'بسم الله الرحمن الرحيم',
    hint: 'سورة الفاتحة - الآية ١',
    icon: '📖',
    imageLabel: 'مصحف مفتوح بنور ذهبي'
  },
  {
    id: 2,
    type: 'verse',
    text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    cleanText: 'الحمد لله رب العالمين',
    hint: 'سورة الفاتحة - الآية ٢',
    icon: '🌟',
    imageLabel: 'نجمة مضيئة وسماء صافية'
  },
  {
    id: 3,
    type: 'letter',
    text: 'أ',
    cleanText: 'الف',
    spokenAliases: ['ا', 'أ', 'ألف', 'الف', 'أرنب', 'ارنب'],
    hint: 'حرف الألف (أ)',
    icon: '🐇',
    imageLabel: 'أرنب أبيض لطيف'
  },
  {
    id: 4,
    type: 'letter',
    text: 'ب',
    cleanText: 'باء',
    spokenAliases: ['ب', 'باء', 'با', 'بطة', 'بطه'],
    hint: 'حرف الباء (ب)',
    icon: '🦆',
    imageLabel: 'بطة صفراء تسبح'
  },
  {
    id: 5,
    type: 'letter',
    text: 'ت',
    cleanText: 'تاء',
    spokenAliases: ['ت', 'تاء', 'تا', 'تفاحة', 'تفاحه'],
    hint: 'حرف التاء (ت)',
    icon: '🍎',
    imageLabel: 'تفاحة حمراء'
  }
];

function StandardAppLogo() {
  return (
    <div className="flex items-center justify-between bg-gradient-to-l from-indigo-700 via-indigo-600 to-purple-700 text-white p-4 rounded-3xl shadow-lg mb-3 border border-indigo-400/30">
      <div className="flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-inner shrink-0">
          <svg
            viewBox="0 0 64 64"
            className="w-10 h-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="الشعار القياسي المدمج لتطبيق علّمني"
          >
            <defs>
              <linearGradient id="standardGold" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
              <linearGradient id="standardTeal" x1="12" y1="16" x2="52" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E0E7FF" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="28" stroke="url(#standardGold)" strokeWidth="2.5" strokeDasharray="4 3" />
            <path
              d="M14 22C14 19.7909 15.7909 18 18 18H29C30.6569 18 32 19.3431 32 21V47C32 45.3431 30.6569 44 29 44H18C15.7909 44 14 45.7909 14 48V22Z"
              fill="url(#standardTeal)"
            />
            <path
              d="M50 22C50 19.7909 48.2091 18 46 18H35C33.3431 18 32 19.3431 32 21V47C32 45.3431 33.3431 44 35 44H46C48.2091 44 50 45.7909 50 48V22Z"
              fill="#C7D2FE"
            />
            <path
              d="M32 7L34.3 11.7L39.5 12.5L35.7 16.1L36.6 21.3L32 18.8L27.4 21.3L28.3 16.1L24.5 12.5L29.7 11.7L32 7Z"
              fill="url(#standardGold)"
            />
            <path d="M19 27H26" stroke="#4338CA" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M19 33H27" stroke="#4338CA" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M37 27H45" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M37 33H43" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black tracking-tight text-white leading-none">
              علّمني
            </h1>
            <span className="text-[10px] font-extrabold bg-amber-400 text-indigo-950 px-2.5 py-0.5 rounded-full shadow-sm">
              القرآن والحروف
            </span>
          </div>
          <p className="text-xs text-indigo-100 mt-1.5 font-medium">
            تجربة صوتية وتفاعلية آلية بالكامل بدون أزرار
          </p>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-white/15 px-3 py-1 rounded-full text-amber-200 border border-white/20">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          تلقائي
        </span>
      </div>
    </div>
  );
}

function normalizeArabic(str) {
  return (str || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064A\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function evaluateSpeech(spoken, stage) {
  const normSpoken = normalizeArabic(spoken);
  const normTarget = normalizeArabic(stage.cleanText);
  if (!normSpoken) {
    return {
      isCorrect: false,
      errorWord: stage.text,
      reason: 'لم أسمع صوتك بوضوح، معليش حاول مرة ثانية'
    };
  }
  if (stage.type === 'letter' && Array.isArray(stage.spokenAliases)) {
    const matched = stage.spokenAliases.some((alias) => {
      const normAlias = normalizeArabic(alias);
      return normSpoken === normAlias || normSpoken.includes(normAlias);
    });
    if (matched || normSpoken === normalizeArabic(stage.text)) {
      return { isCorrect: true, errorWord: '', reason: '' };
    }
    return {
      isCorrect: false,
      errorWord: stage.text,
      reason: `انتبه لنطق حرف "${stage.text}"، معليش حاول مرة ثانية`
    };
  }
  if (normSpoken === normTarget || normSpoken.includes(normTarget)) {
    return { isCorrect: true, errorWord: '', reason: '' };
  }
  const targetWords = normTarget.split(' ');
  const spokenWords = normSpoken.split(' ');
  const wrongWord = targetWords.find((w, idx) => spokenWords[idx] !== w) || targetWords[0];
  return {
    isCorrect: false,
    errorWord: wrongWord,
    reason: `انتبه لكلمة "${wrongWord}"، معليش حاول مرة ثانية`
  };
}

function playApplauseSound() {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const duration = 1.4;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / ctx.sampleRate;
      const clapBurst = Math.sin(t * 55) > 0.2 ? 1 : 0.25;
      const envelope = Math.exp(-t * 1.8) * clapBurst;
      data[i] = (Math.random() * 2 - 1) * envelope * 0.45;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    filter.Q.value = 0.8;

    noise.connect(filter);
    filter.connect(ctx.destination);
    noise.start();
    noise.onended = () => {
      try {
        ctx.close();
      } catch (e) {}
    };
  } catch (e) {}
}

function getDynamicPraise(playerName, streakCount) {
  const phrases = [
    `فنان يا ${playerName}! نجم ذهبي جديد!`,
    `برافو يا ${playerName}! نطق رائع وممتاز جداً!`,
    `مبدع يا ${playerName}! حصلت على نجمة!`
  ];
  return phrases[streakCount % phrases.length];
}

export default function TeachMeGame() {
  const [stageIndex, setStageIndex] = useState(0);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [players, setPlayers] = useState(PLAYERS);
  const [phase, setPhase] = useState('reading');
  const [streak, setStreak] = useState(0);
  const [spokenText, setSpokenText] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '', errorWord: '' });
  const [starAwardedAnim, setStarAwardedAnim] = useState(false);
  const [audioLevel, setAudioLevel] = useState(20);
  const [traceProgress, setTraceProgress] = useState(0);

  const recognitionRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const waveIntervalRef = useRef(null);
  const flowTimeoutRef = useRef(null);
  const silenceTimeoutRef = useRef(null);
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const runIdRef = useRef(0);

  const currentStage = STAGES[stageIndex];
  const currentPlayer = players[playerIndex];

  const stopMicHardware = useCallback(() => {
    if (waveIntervalRef.current) {
      clearInterval(waveIntervalRef.current);
      waveIntervalRef.current = null;
    }
    if (silenceTimeoutRef.current) {
      clearTimeout(silenceTimeoutRef.current);
      silenceTimeoutRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
        recognitionRef.current.abort();
      } catch (e) {}
      recognitionRef.current = null;
    }
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      } catch (e) {}
      mediaStreamRef.current = null;
    }
    setAudioLevel(20);
  }, []);

  const clearAllWorkflow = useCallback(() => {
    runIdRef.current += 1;
    if (flowTimeoutRef.current) {
      clearTimeout(flowTimeoutRef.current);
      flowTimeoutRef.current = null;
    }
    stopMicHardware();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }, [stopMicHardware]);

  const speakArabic = useCallback((text, activeRunId, onEnd) => {
    if (runIdRef.current !== activeRunId) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      flowTimeoutRef.current = setTimeout(() => {
        if (runIdRef.current === activeRunId && onEnd) onEnd();
      }, 1600);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.88;
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        if (runIdRef.current === activeRunId && onEnd) onEnd();
      };
      utterance.onend = done;
      utterance.onerror = done;
      window.speechSynthesis.speak(utterance);
      flowTimeoutRef.current = setTimeout(done, Math.max(2400, text.length * 145));
    } catch (e) {
      flowTimeoutRef.current = setTimeout(() => {
        if (runIdRef.current === activeRunId && onEnd) onEnd();
      }, 1500);
    }
  }, []);

  const openMicAndEvaluate = useCallback(
    async (stage, player, activeRunId) => {
      if (runIdRef.current !== activeRunId) return;
      setPhase('listening');
      setSpokenText('');
      setFeedback({
        type: 'info',
        message: `الميكروفون مفتوح تلقائياً يا ${player.name}... انطق الآن`,
        errorWord: ''
      });

      if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (runIdRef.current !== activeRunId) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          mediaStreamRef.current = stream;
        } catch (err) {}
      }

      waveIntervalRef.current = setInterval(() => {
        setAudioLevel(Math.floor(25 + Math.random() * 75));
      }, 140);

      const SpeechRecognition =
        typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

      const handleEvaluation = (transcript) => {
        if (runIdRef.current !== activeRunId) return;
        stopMicHardware();
        setPhase('evaluating');

        const evaluation = evaluateSpeech(transcript, stage);

        if (evaluation.isCorrect) {
          const nextStreak = streak + 1;
          setStreak(nextStreak);
          setPlayers((prev) =>
            prev.map((p, idx) => (idx === playerIndex ? { ...p, stars: p.stars + 1 } : p))
          );
          setStarAwardedAnim(true);
          playApplauseSound();

          const praiseText = getDynamicPraise(player.name, nextStreak);
          setPhase('reward');
          setFeedback({
            type: 'success',
            message: `⭐ ${praiseText}`,
            errorWord: ''
          });

          speakArabic(praiseText, activeRunId, () => {
            flowTimeoutRef.current = setTimeout(() => {
              if (runIdRef.current !== activeRunId) return;
              setStarAwardedAnim(false);
              setPlayerIndex((prevP) => (prevP + 1) % players.length);
              setStageIndex((prevS) => (prevS + 1) % STAGES.length);
            }, 900);
          });
        } else {
          setStreak(0);
          setPhase('retry');
          setFeedback({
            type: 'error',
            message: evaluation.reason,
            errorWord: evaluation.errorWord
          });

          const retrySpeech = `${evaluation.reason}. اسمعها مرة ثانية: ${stage.text}`;
          speakArabic(retrySpeech, activeRunId, () => {
            if (runIdRef.current !== activeRunId) return;
            setPhase('calling_turn');
            speakArabic(`الآن دورك يا ${player.name}`, activeRunId, () => {
              openMicAndEvaluate(stage, player, activeRunId);
            });
          });
        }
      };

      if (!SpeechRecognition) {
        flowTimeoutRef.current = setTimeout(() => {
          handleEvaluation(stage.cleanText);
        }, 3200);
        return;
      }

      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = 'ar-SA';
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      let finalTranscript = '';
      let latestInterim = '';
      let settled = false;

      const finishListening = () => {
        if (settled) return;
        settled = true;
        handleEvaluation((finalTranscript || latestInterim).trim());
      };

      silenceTimeoutRef.current = setTimeout(finishListening, 6500);

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const txt = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += txt + ' ';
          } else {
            interim += txt;
          }
        }
        latestInterim = interim;
        setSpokenText((finalTranscript || interim).trim());

        if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);
        if (finalTranscript.trim()) {
          silenceTimeoutRef.current = setTimeout(finishListening, 450);
        } else {
          silenceTimeoutRef.current = setTimeout(finishListening, 2200);
        }
      };

      recognition.onerror = () => {
        finishListening();
      };

      recognition.onend = () => {
        finishListening();
      };

      try {
        recognition.start();
      } catch (e) {
        finishListening();
      }
    },
    [playerIndex, players.length, speakArabic, stopMicHardware, streak]
  );

  useEffect(() => {
    clearAllWorkflow();
    const activeRunId = runIdRef.current;

    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    setTraceProgress(0);
    setSpokenText('');
    setStarAwardedAnim(false);
    setFeedback({ type: '', message: '', errorWord: '' });
    setPhase('reading');

    const introPrompt =
      currentStage.type === 'verse'
        ? `استمع للآية: ${currentStage.text}`
        : `استمع للحرف: ${currentStage.hint}. ${currentStage.imageLabel}`;

    speakArabic(introPrompt, activeRunId, () => {
      if (runIdRef.current !== activeRunId) return;
      setPhase('calling_turn');
      speakArabic(`الآن دورك يا ${currentPlayer.name}`, activeRunId, () => {
        openMicAndEvaluate(currentStage, currentPlayer, activeRunId);
      });
    });

    return () => {
      clearAllWorkflow();
    };
  }, [stageIndex, currentStage, currentPlayer, clearAllWorkflow, speakArabic, openMicAndEvaluate]);

  const handleTraceMove = (e) => {
    if (!isDrawingRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = Math.max(8, Math.min(rect.width - 8, clientX - rect.left));
    const y = Math.max(8, Math.min(rect.height - 8, clientY - rect.top));
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#4f46e5';
    ctx.lineTo(x, y);
    ctx.stroke();
    setTraceProgress((prev) => Math.min(100, prev + 2));
  };

  const handleTraceStart = (e) => {
    if (!canvasRef.current) return;
    isDrawingRef.current = true;
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = Math.max(8, Math.min(rect.width - 8, clientX - rect.left));
    const y = Math.max(8, Math.min(rect.height - 8, clientY - rect.top));
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handleTraceEnd = () => {
    isDrawingRef.current = false;
  };

  const totalStars = players.reduce((acc, p) => acc + p.stars, 0);

  return (
    <div
      dir="rtl"
      className="max-w-md mx-auto p-5 bg-gradient-to-b from-sky-50 via-indigo-50 to-purple-100 min-h-screen flex flex-col justify-between font-sans shadow-xl rounded-2xl select-none"
    >
      <div>
        <StandardAppLogo />

        <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-indigo-100">
          <div className="flex justify-between items-center mb-2.5">
            <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              <Star className="text-amber-500 fill-amber-400 w-5 h-5" />
              <span className="font-extrabold text-amber-800 text-sm">{totalStars} نجمة</span>
            </div>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
              المرحلة {stageIndex + 1} من {STAGES.length}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {players.map((player, idx) => {
              const isActive = idx === playerIndex;
              return (
                <div
                  key={player.id}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl border transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md scale-[1.02]'
                      : 'bg-gray-50 text-gray-600 border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg">{player.avatar}</span>
                    <span className="font-bold text-xs">{player.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star
                      className={`w-4 h-4 ${
                        isActive ? 'text-yellow-300 fill-yellow-300' : 'text-amber-400 fill-amber-400'
                      }`}
                    />
                    <span className="font-extrabold text-xs">{player.stars}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-md text-center my-3 flex flex-col items-center relative overflow-hidden border border-indigo-50">
        {starAwardedAnim && (
          <div className="absolute inset-0 bg-amber-400/20 backdrop-blur-[1px] flex flex-col items-center justify-center z-20 animate-fade-in">
            <div className="bg-white p-5 rounded-3xl shadow-2xl border-2 border-amber-300 flex flex-col items-center animate-bounce">
              <Star className="w-16 h-16 text-amber-400 fill-amber-400 mb-2" />
              <span className="font-extrabold text-lg text-amber-700">+1 نجمة ذهبية!</span>
              <span className="text-xs font-bold text-indigo-600 mt-1">
                أحسنت يا {currentPlayer.name}
              </span>
            </div>
          </div>
        )}

        <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full mb-3 flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5" />
          {currentStage.hint}
        </span>

        <div className="text-7xl mb-2 animate-bounce">{currentStage.icon}</div>
        <p className="text-xs text-gray-400 mb-2">{currentStage.imageLabel}</p>

        <h2
          className={`font-extrabold text-gray-800 mb-4 leading-relaxed ${
            currentStage.type === 'letter' ? 'text-6xl my-2 text-indigo-700' : 'text-2xl'
          }`}
        >
          {currentStage.text}
        </h2>

        {phase === 'reading' && (
          <div className="w-full mb-3 p-3.5 rounded-2xl bg-sky-50 border border-sky-200 text-sky-800 flex items-center justify-center gap-2">
            <Volume2 className="w-5 h-5 animate-pulse text-sky-600" />
            <span className="font-bold text-sm">
              جاري قراءة {currentStage.type === 'verse' ? 'الآية' : 'الحرف'}...
            </span>
          </div>
        )}

        {(phase === 'calling_turn' || phase === 'listening') && (
          <div className="w-full mb-3 p-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
            <div className="flex items-center justify-center gap-2 mb-1">
              <User className="w-5 h-5 text-yellow-300" />
              <p className="text-xl font-extrabold">الآن دورك يا {currentPlayer.name} 🎤</p>
            </div>
            <p className="text-xs text-indigo-100">
              {phase === 'calling_turn'
                ? 'استعد للقراءة...'
                : 'الميكروفون مفتوح تلقائياً وسيُغلق بعد إجابتك'}
            </p>
          </div>
        )}

        {phase === 'listening' && (
          <div className="flex flex-col items-center my-2">
            <div className="p-4 rounded-full bg-rose-500 text-white shadow-lg ring-8 ring-rose-100 animate-pulse">
              <Mic className="w-8 h-8" />
            </div>
            <div className="w-full flex justify-center items-center gap-1.5 h-8 mt-2.5">
              {[0.5, 0.9, 1, 0.8, 0.6, 0.95].map((mult, i) => (
                <div
                  key={i}
                  style={{ height: `${Math.max(10, Math.min(32, audioLevel * mult))}px` }}
                  className="w-2 bg-indigo-500 rounded-full transition-all duration-150"
                />
              ))}
            </div>
            {spokenText && (
              <p className="mt-2 text-xs text-gray-700 bg-gray-100 px-3 py-1 rounded-lg font-medium">
                سمعتك تقول: "{spokenText}"
              </p>
            )}
          </div>
        )}

        <div className="w-full mt-2">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>تتبع الكتابة داخل الإطار</span>
            <span>{traceProgress}%</span>
          </div>
          <div className="relative w-full h-24 border-2 border-dashed border-indigo-300 rounded-2xl bg-indigo-50/40 overflow-hidden flex items-center justify-center">
            <span
              className={`font-bold text-indigo-200 pointer-events-none select-none ${
                currentStage.type === 'letter' ? 'text-6xl' : 'text-2xl'
              }`}
            >
              {currentStage.text}
            </span>
            <canvas
              ref={canvasRef}
              width={320}
              height={96}
              onMouseDown={handleTraceStart}
              onMouseMove={handleTraceMove}
              onMouseUp={handleTraceEnd}
              onMouseLeave={handleTraceEnd}
              onTouchStart={handleTraceStart}
              onTouchMove={handleTraceMove}
              onTouchEnd={handleTraceEnd}
              className="absolute inset-0 w-full h-full touch-none"
            />
          </div>
        </div>

        {feedback.message && (
          <div
            className={`mt-3 p-3 rounded-2xl w-full font-medium flex flex-col items-center justify-center gap-1 border ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : feedback.type === 'error'
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700'
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === 'success' ? (
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              ) : feedback.type === 'error' ? (
                <AlertCircle className="w-5 h-5 text-amber-600" />
              ) : (
                <Mic className="w-5 h-5 text-indigo-600" />
              )}
              <span className="text-sm font-bold">{feedback.message}</span>
            </div>
            {feedback.errorWord && (
              <span className="text-xs font-bold text-rose-600 mt-0.5">
                التصحيح: ركّز على نطق "{feedback.errorWord}"
              </span>
            )}
          </div>
        )}
      </div>

      <div className="bg-white/80 px-4 py-2.5 rounded-xl text-center text-xs text-gray-500 flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-indigo-500" />
        <span>تعمل اللعبة آلياً بالكامل وتنتقل للمرحلة التالية تلقائياً</span>
      </div>
    </div>
  );
}
